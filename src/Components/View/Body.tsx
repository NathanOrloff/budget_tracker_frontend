import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import MonthlyBudget from './Graphs/MonthlyBudget';
import YearlyBudget from './Graphs/YearlyBudget';
import TopPlacesSpentAt from './Graphs/TopPlacesSpentAt';
import { useGetBudgetQuery, useListTransactionsQuery } from '../../api/apiQueries';
import { getErrorMessage } from '../utils/error';
import Spinner from '../Utils/Spinner/Spinner';

export default function Body() {
  const d = new Date();
  d.setDate(0); // start of the month
  const { data: thisMonthsTransacs, error, isLoading } = useListTransactionsQuery(d.toISOString().split('T')[0]);
  const { data: budget, error: budgetError, isLoading: budgetIsLoading } = useGetBudgetQuery();
  if (isLoading || budgetIsLoading) {
    return <div><Spinner/></div>
  }
  
  if (error || budgetError) {
    return (
      <Alert severity="error">
          {getErrorMessage(error)}
      </Alert>
    )
  }

  if (thisMonthsTransacs === null || 
      thisMonthsTransacs === undefined || 
      budget === undefined || 
      budget === null) {
    return (
      <Alert severity="error">
          {"Data is undefined"}
      </Alert>
    )
  }

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: "#F5F5F5" }}>
      <MonthlyBudget transactions={thisMonthsTransacs} budget={budget}/>
      <YearlyBudget budget={budget}/>
      <TopPlacesSpentAt transactions={thisMonthsTransacs}/>
    </Box>
  )
}
