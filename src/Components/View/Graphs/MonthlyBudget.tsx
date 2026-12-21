import { BudgetCategory, GetBudgetOutput, TransactionOutput } from '../../../api/types'
import Card from '@mui/material/Card'
import { BarChart } from '@mui/x-charts/BarChart';
import { BackendCategoryToFrontendCategory } from '../../Utils/general';

export type MonthlyBudgetProps = {
    transactions: TransactionOutput[]
    budget: GetBudgetOutput
}

type AmountGroup = {
    amount: number
    budget: number | undefined
}

export default function MonthlyBudget({ transactions, budget }: MonthlyBudgetProps) {

    const findBudgetItem = (target: string): BudgetCategory | undefined => {
        return budget.categories.find(
            (category) => category.personal_finance_category === target
        );
    }

    const accumulatedTransactions = transactions.reduce((map, current) => {
        if (current.amount < 0) return map;
        const currentTotal = map.get(BackendCategoryToFrontendCategory(current.personal_finance_category))?.amount || 0;
        map.set(BackendCategoryToFrontendCategory(current.personal_finance_category), {
            amount: currentTotal + current.amount,
            budget: findBudgetItem(current.personal_finance_category)?.amount
        });
        return map;
    }, new Map<string, AmountGroup>());

    const categories = [...accumulatedTransactions.keys()];
    const [totals, budgets] = [...accumulatedTransactions.values()].reduce<[number[], any[]]>(
        ([amount, budget], item) => {
            amount.push(item.amount);
            budget.push(item.budget ?? null);
            return [amount, budget];
        },
        [[],[]]
    );

    return (
        <Card variant="outlined" sx={{
            maxWidth: 1000,
            minWidth: 600,
            margin: 'auto',
            mt: 4
        }}>
            <BarChart
                xAxis={[{
                    scaleType: 'band',
                    data: categories,
                    tickLabelInterval: () => true,
                    tickLabelStyle: {
                        angle: -45,
                        textAnchor: 'end',
                        fontSize: 12,
                    },
                    height: 100,
                }]}
                series={[{ data: totals, label: 'Spent' }, { data: budgets.map((v) => v ?? null), label: 'Budget' }]}
                height={350}
            />
        </Card>
    )
}