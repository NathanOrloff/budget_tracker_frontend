import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { getCurrentSession } from '../Components/Auth/authService';
import { AccountIsRegisteredOutput, CreateLinkTokenOutput, ExchangePublicTokenInput, GetBudgetOutput, TransactionOutput, UpsertBudgetInput } from './types';

export const budgetAppApi = createApi({
    reducerPath: 'budgetAppApi',
    baseQuery: fetchBaseQuery({ 
        baseUrl: 'https://xd5zmpykkb.execute-api.us-west-2.amazonaws.com/prod/',
        prepareHeaders: async (headers, _) => {
            const token = await getCurrentSession();
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            headers.set('Content-Type', 'application/json');

            return headers;
        },
    }),
    
    endpoints: (build) => ({
        listTransactions: build.query<TransactionOutput[], string>({
            query: (fromDate) => ({
                url: `transactions`,
                params: { from_date: fromDate },
            }),
            transformResponse: (res: { data: TransactionOutput[] | null }) => res.data ?? [],
        }),

        getMonthlyTransactionTotals: build.query<Record<string, number>, void>({
            query: () => `transactions/totals-by-month`
        }),

        accountIsRegistered: build.query<AccountIsRegisteredOutput, void>({
            query: () => `account-is-registered`
        }),

        getBudget: build.query<GetBudgetOutput, void>({
            query: () => `budget`,
            transformResponse: (response: { data: GetBudgetOutput }) => response.data,
        }),

        upsertBudget: build.mutation<void, UpsertBudgetInput>({
            query: (input) => ({
                url: `budget`,
                method: 'POST',
                body: {
                    categories: input.categories
                },
            }),
        }),

        createLinkToken: build.mutation<CreateLinkTokenOutput, void>({
            query: () => `create-link-token`
        }),

        exchangePublicToken: build.mutation<void, ExchangePublicTokenInput>({
            query: (input) => ({
                url: `exchange-public-token`,
                method: 'POST',
                body: {
                    public_token: input.public_token, 
                    institution_name: input.institution_name 
                },
            }),
        })
    }),
});

export const {
    useListTransactionsQuery,
    useGetMonthlyTransactionTotalsQuery,
    useAccountIsRegisteredQuery,
    useGetBudgetQuery,
    useUpsertBudgetMutation,
    useCreateLinkTokenMutation,
    useExchangePublicTokenMutation
} = budgetAppApi