import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDerivedHoldingSummary = os
  .route({
    method: 'GET',
    path: '/derived/holdingSummary',
    tags: ['Derived'],
    summary: 'Get Holding Summary',
    description:
      'The get holding summary service is used to get the summary of asset classifications for the user.<br>By default, accounts with status as ACTIVE and TO BE CLOSED will be considered.<br>If the include parameter value is passed as details then a summary with holdings and account information is returned.<br>',
  })
  .input(
    v.object({
      accountIds: v.optional(v.string()),
      classificationType: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDerivedNetworth = os
  .route({
    method: 'GET',
    path: '/derived/networth',
    tags: ['Derived'],
    summary: 'Get Networth Summary',
    description:
      'The get networth service is used to get the networth for the user.<br>If the include parameter value is passed as details then networth with historical balances is returned. <br>',
  })
  .input(
    v.object({
      accountIds: v.optional(v.string()),
      container: v.optional(v.string()),
      fromDate: v.optional(v.string()),
      include: v.optional(v.string()),
      interval: v.optional(v.string()),
      skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      toDate: v.optional(v.string()),
      top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDerivedTransactionSummary = os
  .route({
    method: 'GET',
    path: '/derived/transactionSummary',
    tags: ['Derived'],
    summary: 'Get Transaction Summary',
    description:
      "The transaction summary service provides the summary values of transactions for the given date range by category type, high-level categories, or system-defined categories.<br><br>Yodlee has the transaction data stored for a day, month, year and week per category as per the availability of user's data. If the include parameter value is passed as details, then summary details will be returned depending on the interval passed-monthly is the default.<br><br><b>Notes:</b><ol> <li> Details can be requested for only one system-defined category<li>Passing categoryType is mandatory except when the groupBy value is CATEGORY_TYPE<li>Dates will not be respected for monthly, yearly, and weekly details<li>When monthly details are requested, only the fromDate and toDate month will be respected<li>When yearly details are requested, only the fromDate and toDate year will be respected<li>For weekly data points, details will be provided for every Sunday date available within the fromDate and toDate<li>This service supports the localization feature and accepts locale as a header parameter</li></ol>",
  })
  .input(
    v.object({
      accountId: v.optional(v.string()),
      categoryId: v.optional(v.string()),
      categoryType: v.optional(v.string()),
      fromDate: v.optional(v.string()),
      groupBy: v.string(),
      include: v.optional(v.string()),
      includeUserCategory: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      interval: v.optional(v.string()),
      toDate: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
