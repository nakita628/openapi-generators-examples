import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  TransactionCategorizationRuleInfoSchema,
  TransactionCategoryRequestSchema,
  UpdateCategoryRequestSchema,
  UpdateTransactionSchema,
} from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Get Transactions',
    description:
      "The Transaction service is used to get a list of transactions for a user.<br>By default, this service returns the last 30 days of transactions from today's date.<br>The keyword parameter performs a contains search on the original, consumer, and simple description attributes, replace the special characters #, &, and + with percent-encoding values %23, %26, and %2B respectively. Eg: for -Debit# , pass the input as -Debit%23.<br>Values for categoryId parameter can be fetched from get transaction category list service.<br> The categoryId is used to filter transactions based on system-defined category as well as user-defined category.<br>User-defined categoryIds should be provided in the filter with the prefix ''U''. E.g. U10002<br>The skip and top parameters are used for pagination. In the skip and top parameters pass the number of records to be skipped and retrieved, respectively. The response header provides the links to retrieve the next and previous set of transactions.<br>Double quotes in the merchant name will be prefixed by backslashes (&#92;) in the response, e.g. Toys \"R\" Us. <br>sourceId is a unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts. Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.<br><br><b>Note</b><li> <a href=\"https://developer.yodlee.com/docs/api/1.1/Transaction_Data_Enrichment\">TDE</a> is made available for bank and card accounts and for the US market only.The address field in the response is available only when the TDE key is turned on.<li>The pagination feature is available by default. If no values are passed in the skip and top parameters, the API will only return the first 500 transactions.<li>This service supports the localization feature and accepts locale as a header parameter.<br>",
  })
  .input(
    type({
      'accountId?': type('string'),
      'baseType?': type('string'),
      'categoryId?': type('string'),
      'categoryType?': type('string'),
      'container?': type('string'),
      'detailCategoryId?': type('string'),
      'fromDate?': type('string'),
      'highLevelCategoryId?': type('string'),
      'keyword?': type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'toDate?': type('string'),
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsCategories = os
  .route({
    method: 'GET',
    path: '/transactions/categories',
    tags: ['Transactions'],
    summary: 'Get Transaction Category List',
    description:
      'The categories service returns the list of available transaction categories.<br>High level category is returned in the response only if it is opted by the customer.<br>When invoked by passing the cobrand session or admin access token, this service returns the supported transaction categories at the cobrand level. <br>When invoked by passing the cobrand session and the user session or user access token, this service returns the transaction categories <br>along with user-defined categories.<br>Double quotes in the user-defined category name will be prefixed by backslashes (&#92;) in the response, <br>e.g. Toys "R" Us.<br/>Source and id are the primary attributes of the category entity.<br><br><b>Note:</b><li>This service supports the localization feature and accepts locale as a header parameter.</li>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsCategories = os
  .route({
    method: 'POST',
    path: '/transactions/categories',
    tags: ['Transactions'],
    summary: 'Create Category',
    description:
      'The create transaction categories service is used to create user-defined categories for a system-defined category.<br>The parentCategoryId is the system-defined category id.This can be retrieved using get transaction categories service.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 201 (Created successfully).<br>',
    successStatus: 201,
    successDescription: 'Created Successfully',
  })
  .input(TransactionCategoryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransactionsCategories = os
  .route({
    method: 'PUT',
    path: '/transactions/categories',
    tags: ['Transactions'],
    summary: 'Update Category',
    description:
      'The update transaction categories service is used to update the transaction category name<br>for a high level category, a system-defined category and a user-defined category.<br>The renamed category can be set back to the original name by passing an empty string for categoryName.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 204 (Success without content).<br>',
    successStatus: 204,
    successDescription: 'Updated Successfully',
  })
  .input(UpdateCategoryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsCategoriesRules = os
  .route({
    method: 'GET',
    path: '/transactions/categories/rules',
    tags: ['Transactions'],
    summary: 'Get Transaction Categorization Rules',
    description:
      'The get transaction categorization rule service is used to get all the categorization rules.<br>',
    deprecated: true,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsCategoriesRules = os
  .route({
    method: 'POST',
    path: '/transactions/categories/rules',
    tags: ['Transactions'],
    summary: 'Create or Run Transaction Categorization Rule',
    description:
      'The Create or Run Transaction Categorization Rule endpoint is used to: <br>Create transaction categorization rules for both system and user-defined categories.<br>Run all the transaction categorization rules to categorize transactions by calling the endpoint with action=run as the query parameter. <br><br>The input body parameters to create transaction categorization rules follow:<br>     categoryId - This field is mandatory and numeric<br>     priority - This field is optional and numeric. Priority decides the order in which the rule gets applied on transactions.<br>     ruleClause - This field is mandatory and should contain at least one rule<br>     field - The value can be description or amount<br><br>       If the field value is description then,<br>         1. operation - value can be stringEquals or stringContains<br>         2. value - value should be min of 3 and max of 50 characters<br><br>       If the field value is amount then, <br>         1. operation - value can be numberEquals, numberLessThan, numberLessThanEquals, numberGreaterThan or numberGreaterThanEquals<br>         2. value - min value 0 and a max value of 99999999999.99 is allowed<br>The HTTP response code is 201 (Created Successfully).',
    successStatus: 201,
    successDescription: 'Created Successfully',
  })
  .input(type({ 'action?': type('string'), 'ruleParam?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsCategoriesRulesRuleId = os
  .route({
    method: 'POST',
    path: '/transactions/categories/rules/{ruleId}',
    tags: ['Transactions'],
    summary: 'Run Transaction Categorization Rule',
    description:
      'The run transaction categorization rule service is used to run a rule on transactions, to categorize the transactions.<br>The HTTP response code is 204 (Success with no content).<br>',
    successStatus: 204,
    successDescription: 'Run Successfully',
  })
  .input(
    type({
      ruleId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      action: type("'run'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransactionsCategoriesRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/transactions/categories/rules/{ruleId}',
    tags: ['Transactions'],
    summary: 'Update Transaction Categorization Rule',
    description:
      'The update transaction categorization rule service is used to update a categorization rule for both system-defined category as well as user-defined category.<br>ruleParam JSON input should be as explained in the create transaction categorization rule service.<br>The HTTP response code is 204 (Success without content).<br>',
    successStatus: 204,
    successDescription: 'Updated Successfully',
  })
  .input(
    type({
      ruleId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      rule: TransactionCategorizationRuleInfoSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsCategoriesRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/transactions/categories/rules/{ruleId}',
    tags: ['Transactions'],
    summary: 'Delete Transaction Categorization Rule',
    description:
      'The delete transaction categorization rule service is used to delete the given user-defined transaction categorization rule for both system-defined category as well as user-defined category.<br>This will delete all the corresponding rule clauses associated with the rule.<br>The HTTP response code is 204 (Success without content).<br>',
    successStatus: 204,
    successDescription: 'Deleted Successfully',
  })
  .input(
    type({
      ruleId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsCategoriesTxnRules = os
  .route({
    method: 'GET',
    path: '/transactions/categories/txnRules',
    tags: ['Transactions'],
    summary: 'Get Transaction Categorization Rules',
    description:
      'The get transaction categorization rule service is used to get all the categorization rules.<br>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsCategoriesCategoryId = os
  .route({
    method: 'DELETE',
    path: '/transactions/categories/{categoryId}',
    tags: ['Transactions'],
    summary: 'Delete Category',
    description:
      'The delete transaction categories service is used to delete the given user-defined category.<br>The HTTP response code is 204 (Success without content).<br>',
    successStatus: 204,
    successDescription: 'Deleted Successfully',
  })
  .input(
    type({
      categoryId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsCount = os
  .route({
    method: 'GET',
    path: '/transactions/count',
    tags: ['Transactions'],
    summary: 'Get Transactions Count',
    description:
      'The count service provides the total number of transactions for a specific user depending on the input parameters passed.<br>If you are implementing pagination for transactions, call this endpoint before calling GET /transactions to know the number of transactions that are returned for the input parameters passed.<br>The functionality of the input parameters remains the same as that of the GET /transactions endpoint.<br>',
  })
  .input(
    type({
      'accountId?': type('string'),
      'baseType?': type('string'),
      'categoryId?': type('string'),
      'categoryType?': type('string'),
      'container?': type('string'),
      'detailCategoryId?': type('string'),
      'fromDate?': type('string'),
      'highLevelCategoryId?': type('string'),
      'keyword?': type('string'),
      'toDate?': type('string'),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransactionsTransactionId = os
  .route({
    method: 'PUT',
    path: '/transactions/{transactionId}',
    tags: ['Transactions'],
    summary: 'Update Transaction',
    description:
      'The update transaction service is used to update the category,consumer description, memo for a transaction.<br>The HTTP response code is 204 (Success without content).<br>',
    successStatus: 204,
    successDescription: 'Updated Successfully',
  })
  .input(
    type({
      transactionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      transaction: UpdateTransactionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
