import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BalanceDefinitionSchema,
  BalanceLimitSchema,
  LoyaltyProgramSchema,
  RedeemSchema,
  RuleConditionResponseSchema,
  TierGroupSchema,
  TierSchema,
  TransactionSchema,
  ValueResponseSchema,
} from '../components'

export const getLoyaltyBalanceProgramsPidActiveBalance = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/active-balance',
    tags: ['Balance'],
    summary: 'Get Active Balances API',
    description: 'Returns Active Balances',
    successDescription: 'Successful retrieval of active balances',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sortField?': type("'createdAt'"),
      'sort?': type("'asc' | 'desc'"),
      contactId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      balanceDefinitionId: type('string.uuid'),
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Total number of active balances.'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Unique identifier of the loyalty program.',
      ),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the contact.'),
      'balanceDefinitionId?': type('string.uuid').describe(
        'Unique identifier of the balance definition.',
      ),
      'activeBalances?': type(
        type({
          'id?': type('string.uuid').describe('Unique identifier of the balance entry.'),
          'amount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Current balance amount.'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the balance was created.'),
          'expiresAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the balance expires (if applicable).'),
        }),
      )
        .array()
        .describe('List of active balances.'),
    }).describe('Active balance response for a specific contact and balance definition.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyBalanceProgramsPidBalanceDefinitions = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/balance-definitions',
    tags: ['Balance'],
    summary: 'Get balance definition list',
    description: 'Returns balance definition page',
    successDescription: 'Successful retrieval of balance definition page',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sortField?': type("'name' | 'created_at' | 'updated_at'"),
      'sort?': type("'asc' | 'desc'"),
      'version?': type("'active' | 'draft'"),
    }),
  )
  .output(
    type({
      'items?': type(BalanceDefinitionSchema).array().describe('list of balance definitions'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidBalanceDefinitions = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/balance-definitions',
    tags: ['Balance'],
    summary: 'Create balance definition',
    description: 'Creates balance definition and returns information',
    successDescription: 'Successful creation of balance definition',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'balanceAvailabilityDurationModifier?': type(
        "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
      ).describe('Defines when the balance expires within the selected duration.'),
      'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for balance validity.',
      ),
      'balanceAvailabilityDurationValue?': type('number.integer').describe(
        'Number of time units before the balance expires.',
      ),
      'balanceExpirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
      ),
      'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
        'Defines whether partial credit is allowed when reaching max balance.',
      ),
      'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Defines rounding strategy for credit transactions.',
      ),
      'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Defines rounding strategy for debit transactions.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Short description of the balance definition.'),
      'imageRef?': type('string').describe('URL of an optional image reference.'),
      'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
      'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
      'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
      'meta?': type({
        'isInternal?': type('boolean').describe(
          'Indicates whether the balance definition is internal.',
        ),
        '+': 'delete',
      }).describe('Additional metadata for the balance definition.'),
      'minAmount?': type('number').describe('Minimum allowable balance amount.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the balance definition.'),
      unit: type
        .enumerated(
          'POINTS',
          'EUR',
          'USD',
          'MXN',
          'GBP',
          'INR',
          'CAD',
          'SGD',
          'RON',
          'JPY',
          'MYR',
          'CLP',
          'PEN',
          'MAD',
          'AUD',
          'CHF',
          'BRL',
        )
        .describe('Unit of balance measurement.'),
    }),
  )
  .output(BalanceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdid = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    tags: ['Balance'],
    summary: 'Get balance definition',
    description: 'Returns balance definition',
    successDescription: 'Successful retrieval of balance definition',
  })
  .input(
    type({
      pid: type('string.uuid'),
      bdid: type('string.uuid'),
      'version?': type("'active' | 'draft'"),
    }),
  )
  .output(BalanceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdid = os
  .route({
    method: 'PUT',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    tags: ['Balance'],
    summary: 'Update balance definition',
    description: 'Updates Balance definition',
    successDescription: 'Successful update of balance definition',
  })
  .input(
    type({
      pid: type('string.uuid'),
      bdid: type('string.uuid'),
      'balanceAvailabilityDurationModifier?': type(
        "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
      ).describe('Defines when the balance expires within the selected duration.'),
      'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for balance validity.',
      ),
      'balanceAvailabilityDurationValue?': type('number.integer').describe(
        'Number of time units before the balance expires.',
      ),
      'balanceExpirationDate?': type('string').describe(
        'Expiration date (`dd/mm` format) or empty if not applicable.',
      ),
      'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
        'Defines whether partial credit is allowed when reaching max balance.',
      ),
      'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Rounding strategy for credit transactions.',
      ),
      'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Rounding strategy for debit transactions.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Short description of the balance definition.'),
      'imageRef?': type('string').describe('URL of an optional image reference.'),
      'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
      'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
      'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
      'meta?': type({
        'isInternal?': type('boolean').describe(
          'Indicates whether the balance definition is internal.',
        ),
        '+': 'delete',
      }).describe('Optional metadata for the balance definition.'),
      'minAmount?': type('number').describe('Minimum allowable balance amount.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the balance definition.'),
      unit: type
        .enumerated(
          'POINTS',
          'EUR',
          'USD',
          'MXN',
          'GBP',
          'INR',
          'CAD',
          'SGD',
          'RON',
          'JPY',
          'MYR',
          'CLP',
          'PEN',
          'MAD',
          'AUD',
          'CHF',
          'BRL',
        )
        .describe('Unit of balance measurement.'),
    }),
  )
  .output(BalanceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdid = os
  .route({
    method: 'DELETE',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    tags: ['Balance'],
    summary: 'Delete balance definition',
    description: 'Delete Balance definition',
    successStatus: 204,
    successDescription: 'Successful deletion of balance definition',
  })
  .input(type({ pid: type('string.uuid'), bdid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimits = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits',
    tags: ['Balance'],
    summary: 'Create balance limits',
    description: 'Creates balance limit and sends the created UUID along with the data',
    successDescription: 'Successful creation of balance limit',
  })
  .input(
    type({
      pid: type('string.uuid'),
      bdid: type('string.uuid'),
      constraintType: type("'transaction' | 'amount'").describe(
        'Defines whether the limit applies to transaction count or amount.',
      ),
      durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for which the limit is applicable.',
      ),
      durationValue: type('number.integer').describe('Number of time units for the balance limit.'),
      'slidingSchedule?': type('boolean').describe(
        'Determines if the limit resets on a rolling schedule.',
      ),
      transactionType: type("'credit' | 'debit'").describe(
        'Specifies whether the limit applies to credit or debit transactions.',
      ),
      value: type('number.integer').describe(
        'Maximum allowed value for the specified constraint type.',
      ),
    }),
  )
  .output(BalanceLimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    tags: ['Balance'],
    summary: 'Get balance limits',
    description: 'Fetches balance limits and send the created UUID along with the data',
    successDescription: 'Successful retrieval of balance limit',
  })
  .input(
    type({
      pid: type('string.uuid'),
      bdid: type('string.uuid'),
      blid: type('string.uuid'),
      'version?': type("'active' | 'draft'"),
    }),
  )
  .output(BalanceLimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid = os
  .route({
    method: 'PUT',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    tags: ['Balance'],
    summary: 'Updates balance limit',
    description: 'Updates balance limit',
    successDescription: 'Successful update of balance limit',
  })
  .input(
    type({
      pid: type('string.uuid'),
      bdid: type('string.uuid'),
      blid: type('string.uuid'),
      constraintType: type("'transaction' | 'amount'").describe(
        'Defines whether the limit applies to transaction count or amount.',
      ),
      durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for which the limit is applicable.',
      ),
      durationValue: type('number.integer').describe('Number of time units for the balance limit.'),
      'slidingSchedule?': type('boolean').describe(
        'Determines if the limit resets on a rolling schedule.',
      ),
      transactionType: type("'credit' | 'debit'").describe(
        'Specifies whether the limit applies to credit or debit transactions.',
      ),
      value: type('number.integer').describe(
        'Maximum allowed value for the specified constraint type.',
      ),
    }),
  )
  .output(BalanceLimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid = os
  .route({
    method: 'DELETE',
    path: '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    tags: ['Balance'],
    summary: 'Delete balance limit',
    description: 'Delete balance limit',
    successStatus: 204,
    successDescription: 'Successful deletion of balance definition',
  })
  .input(type({ pid: type('string.uuid'), bdid: type('string.uuid'), blid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyBalanceProgramsPidContactBalances = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/contact-balances',
    tags: ['Balance'],
    summary: 'Get balance list',
    description:
      'Returns contact balances for a given balance definition across all subscriptions.',
    successDescription: 'Successful retrieval of contact balance',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sort?': type("'asc' | 'desc'"),
      'sortField?': type("'updatedAt' | 'value'"),
      balanceDefinitionId: type('string.uuid'),
    }),
  )
  .output(
    type({
      'balanceDefinitionId?': 'string',
      'balances?': type(
        type({
          'contactId?': 'number.integer',
          'loyaltySubscriptionId?': 'string',
          'updatedAt?': 'string',
          'value?': 'number',
        }),
      ).array(),
      'count?': 'number.integer',
      'loyaltyProgramId?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidCreateOrder = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/create-order',
    tags: ['Balance'],
    summary: 'Create balance order',
    description: 'Returns created order',
    successDescription: 'Successful creation of order',
  })
  .input(
    type({
      pid: type('string.uuid'),
      amount: type('number').describe('Order amount (must be non-zero).'),
      balanceDefinitionId: type('string').describe(
        'Unique identifier (UUID) of the associated balance definition.',
      ),
      contactId: type('number.integer >= 1').describe(
        'Unique identifier of the contact placing the order (must be ≥ 1).',
      ),
      dueAt: type('string').describe('RFC3339 timestamp specifying when the order is due.'),
      'expiresAt?': type('string').describe(
        'Optional RFC3339 timestamp defining order expiration.',
      ),
      'meta?': type('unknown').describe('Optional metadata associated with the order.'),
      source: type("'engine' | 'user'").describe('Specifies the origin of the order.'),
    }),
  )
  .output(
    type({
      amount: type('number').describe('Order amount (must not be zero).'),
      'balanceDefinitionId?': type('string').describe(
        'Optional unique identifier (UUID) of the associated balance definition.',
      ),
      contactId: type('number.integer >= 1').describe(
        'Unique identifier of the contact placing the order (must be ≥ 1).',
      ),
      createdAt: type('string').describe(
        'RFC3339 timestamp indicating when the order was created.',
      ),
      dueAt: type('string').describe(
        'RFC3339 timestamp specifying when the order is due in the future.',
      ),
      'expiresAt?': type('string').describe(
        'Optional RFC3339 timestamp defining order expiration in the future.',
      ),
      'id?': type('string').describe('Unique identifier for the balance order.'),
      loyaltyProgramId: type('string').describe(
        'Unique identifier of the loyalty program associated with the order.',
      ),
      'meta?': type('unknown').describe('Optional metadata associated with the order.'),
      'processedAt?': type('string').describe(
        'Optional RFC3339 timestamp indicating when the order was processed.',
      ),
      'transactionid?': type('string').describe(
        'Optional reference to the associated transaction ID.',
      ),
      updatedAt: type('string').describe(
        'RFC3339 timestamp indicating the last update to the order.',
      ),
    }).describe(
      'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyBalanceProgramsPidSubscriptionsCidBalances = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
    tags: ['Balance'],
    summary: 'Get subscription balances',
    description: 'Returns subscription balances',
    successDescription: 'Successful retrieval of contact balance',
  })
  .input(
    type({
      cid: type('string'),
      pid: type('string.uuid'),
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'loyaltyProgramId?': type('string.uuid').describe(
        'Unique identifier of the loyalty program.',
      ),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the contact.'),
      'balance?': type(
        type({
          'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
          'value?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Aggregate balance value for this definition.'),
        }),
      )
        .array()
        .describe('Aggregate balance per balance definition.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidSubscriptionsCidBalances = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
    tags: ['Balance'],
    summary: 'Create subscription balances',
    description: 'Creates a balance for a contact',
    successDescription: 'Successful creation of balance',
  })
  .input(
    type({
      pid: type('string.uuid'),
      cid: type('string.uuid'),
      balanceDefinitionId: type('string').describe(
        'Unique identifier (UUID) of the balance definition associated with the new balance.',
      ),
    }),
  )
  .output(
    type({
      'id?': type('string.uuid').describe('Unique identifier for the balance.'),
      'amount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The current amount available in the balance.'),
      'loyaltyProgramId?': type('string.uuid').describe('Loyalty program ID.'),
      'organizationId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Organization ID.'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contact ID.'),
      'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when the balance was created.'),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration timestamp of the balance.'),
      'consumedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when the balance was last consumed.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyBalanceProgramsPidTransactionHistory = os
  .route({
    method: 'GET',
    path: '/loyalty/balance/programs/{pid}/transaction-history',
    tags: ['Balance'],
    summary: 'Get Transaction History API',
    description: 'Returns transaction history',
    successDescription: 'Successful retrieval of transaction history',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sortField?': type("'createdAt'"),
      'sort?': type("'asc' | 'desc'"),
      contactId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      balanceDefinitionId: type('string.uuid'),
      'status?': type("'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'"),
      'transactionType?': type("'credit' | 'debit'"),
      'loyaltySubscriptionId?': type('string'),
    }),
  )
  .output(
    type({
      'balanceDefinitionId?': type('string').describe(
        'Unique identifier of the associated balance definition.',
      ),
      'contactId?': type('number.integer').describe(
        'Unique identifier of the contact related to the transactions.',
      ),
      'count?': type('number.integer').describe('Total number of transactions in the history.'),
      'loyaltyProgramId?': type('string').describe(
        'Unique identifier of the associated loyalty program.',
      ),
      'transactionHistory?': type(
        type({
          'amount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The transaction amount.'),
          'transactionType?': type("'credit' | 'debit'").describe('The type of the transaction.'),
          'balanceExpirationDate?': type('string').describe(
            'Expiration date of the balance associated with this transaction.',
          ),
          'cancelledAt?': type('string').describe(
            'Timestamp when the transaction was canceled, if applicable.',
          ),
          'completedAt?': type('string').describe(
            'Timestamp when the transaction was successfully completed.',
          ),
          'createdAt?': type('string').describe('Timestamp when the transaction was initiated.'),
          'id?': type('string').describe('Unique identifier of the transaction.'),
          'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
          'rejectReason?': type('string').describe(
            'Reason for rejection, if the transaction was declined.',
          ),
          'rejectedAt?': type('string').describe('Timestamp when the transaction was rejected.'),
          'status?': type('string').describe(
            'Current status of the transaction (e.g., pending, completed, rejected).',
          ),
        }).describe(
          'Represents a record of a past transaction, including status and key timestamps.',
        ),
      )
        .array()
        .describe('List of past transactions associated with the balance.'),
    }).describe(
      'Response containing transaction history details for a specific balance and contact.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidTransactions = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/transactions',
    tags: ['Balance'],
    summary: 'Create new transaction',
    description: 'Creates new transaction and returns information',
    successDescription: 'Transaction created successfully',
  })
  .input(
    type({
      pid: type('string.uuid'),
      amount: type('number').describe(
        'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
      ),
      'transactionType?': type("'credit' | 'debit'").describe(
        'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
      ),
      balanceDefinitionId: type('string.uuid').describe(
        'Unique identifier (UUID) of the associated balance definition.',
      ),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
        ),
      'LoyaltySubscriptionId?': type('string').describe(
        'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
      ),
      'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
      'ttl?': type('number.integer >= 10').describe(
        'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
      ),
      'eventTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
      ),
      'autoComplete?': type('boolean').describe(
        'Whether the transaction should be automatically completed.',
      ),
      'balanceExpiryInMinutes?': type('number.integer >= 1').describe(
        'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
      ),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidTransactionsTidCancel = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/transactions/{tid}/cancel',
    tags: ['Balance'],
    summary: 'Cancel transaction',
    description: 'Cancels transaction',
    successDescription: 'Transaction information',
  })
  .input(type({ pid: type('string.uuid'), tid: type('string.uuid') }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyBalanceProgramsPidTransactionsTidComplete = os
  .route({
    method: 'POST',
    path: '/loyalty/balance/programs/{pid}/transactions/{tid}/complete',
    tags: ['Balance'],
    summary: 'Complete transaction',
    description: 'Completes transaction',
    successDescription: 'Transaction information',
  })
  .input(type({ pid: type('string.uuid'), tid: type('string.uuid') }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyConfigPrograms = os
  .route({
    method: 'GET',
    path: '/loyalty/config/programs',
    tags: ['Program'],
    summary: 'Get loyalty program list',
    description: 'Returns list of loyalty programs',
    successDescription: 'Loyalty Program page',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort_field?': type("'name' | 'created_at' | 'updated_at'"),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(type({ 'items?': type(LoyaltyProgramSchema).array().describe('Loyalty Program list') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyConfigPrograms = os
  .route({
    method: 'POST',
    path: '/loyalty/config/programs',
    tags: ['Program'],
    summary: 'Create loyalty program',
    description: 'Creates loyalty program',
    successDescription: 'Successfully created loyalty program.',
  })
  .input(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional description of the loyalty program (max 256 chars).'),
      'documentId?': type('string').describe('Optional unique document ID.'),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Optional metadata related to the loyalty program.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Required name of the loyalty program (max 128 chars).'),
    }),
  )
  .output(LoyaltyProgramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyConfigProgramsPid = os
  .route({
    method: 'GET',
    path: '/loyalty/config/programs/{pid}',
    tags: ['Program'],
    summary: 'Get loyalty program Info',
    description: 'Returns loyalty program',
    successDescription: 'Successfully retrieved loyalty program.',
  })
  .input(type({ pid: type('string.uuid') }))
  .output(LoyaltyProgramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoyaltyConfigProgramsPid = os
  .route({
    method: 'PUT',
    path: '/loyalty/config/programs/{pid}',
    tags: ['Program'],
    summary: 'Update loyalty program',
    description: 'Updates loyalty program',
    successDescription: 'Successfully updated loyalty program.',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'description?': type('string').describe('Loyalty Program description'),
      'meta?': type({}).describe('Loyalty Program meta data'),
      name: type('string').describe('Loyalty Program name'),
    }),
  )
  .output(LoyaltyProgramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyConfigProgramsPid = os
  .route({
    method: 'DELETE',
    path: '/loyalty/config/programs/{pid}',
    tags: ['Program'],
    summary: 'Delete Loyalty Program',
    description: 'Deletes Loyalty Program',
    successStatus: 204,
    successDescription: 'Successfully deleted loyalty program.',
  })
  .input(type({ pid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLoyaltyConfigProgramsPid = os
  .route({
    method: 'PATCH',
    path: '/loyalty/config/programs/{pid}',
    tags: ['Program'],
    summary: 'Partially update loyalty program',
    description: 'Partially updates loyalty program',
    successDescription: 'Successfully updated loyalty program.',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'description?': type('string').describe('Loyalty Program description'),
      'meta?': type({}).describe('Loyalty Program meta data'),
      'name?': type('string').describe('Loyalty Program name'),
    }),
  )
  .output(LoyaltyProgramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyConfigProgramsPidAccountInfo = os
  .route({
    method: 'GET',
    path: '/loyalty/config/programs/{pid}/account-info',
    tags: ['Program'],
    summary: 'Get Subscription Data',
    description:
      'Get Information of balances, tiers, rewards and subscription members for a subscription',
    successDescription: 'Successfully retrieved subscription info.',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'contactId?': type('string'),
      'params?': type('string'),
      'loyaltySubscriptionId?': type('string'),
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'balance?': type({
        'balances?': type(
          type({
            'balanceDefinitionId?': type('string').describe(
              'Unique identifier for the balance definition).',
            ),
            'balanceDefinitionName?': type('string').describe('Name of the balance definition.'),
            'value?': type('number').describe('The amount of the balance.'),
          }),
        )
          .array()
          .describe('List of balance details associated with the contact.'),
        'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
        'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
      }).describe('Balance details for the subscription.'),
      'loyaltyProgramName?': type('string').describe('Name of the loyalty program.'),
      'members?': type(
        type({
          'createdAt?': type('string').describe('Timestamp when the member was created.'),
          'memberContactId?': type('number.integer').describe('Unique identifier of the member.'),
          'updatedAt?': type('string').describe('Timestamp when the member was last updated.'),
        }),
      )
        .array()
        .describe('List of members associated with the subscription.'),
      'membership?': type({
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription was created.'),
        'loyaltySubscriptionId?': type('string').describe(
          'Unique identifier of the loyalty subscription.',
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription was last updated.'),
      }).describe(
        'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
      ),
      'reward?': type(
        type({
          'code?': type('string').describe('Reward code assigned to the contact.'),
          'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
          'createdAt?': type('string').describe('Timestamp when the reward was created.'),
          'expirationDate?': type('string').describe('Expiration date of the reward.'),
          'id?': type('string').describe('Unique identifier of the reward.'),
          'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
          'meta?': type({ '[string]': 'unknown' }).describe(
            'Additional metadata related to the reward.',
          ),
          'publicDescription?': type('string').describe(
            'Customer-facing description of the reward, as configured on the reward definition.',
          ),
          'rewardId?': type('string').describe('Unique identifier of the reward definition.'),
          'rewardName?': type('string').describe(
            'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
          ),
          'unit?': type
            .enumerated(
              'PERCENT',
              'EUR',
              'USD',
              'MXN',
              'GBP',
              'INR',
              'CAD',
              'SGD',
              'RON',
              'JPY',
              'MYR',
              'CLP',
              'PEN',
              'MAD',
              'AUD',
              'CHF',
              'BRL',
            )
            .describe(
              "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
            ),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward was last updated.'),
          'validFrom?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date from which the voucher becomes valid.'),
          'value?': type('number').describe(
            "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
          ),
        }),
      )
        .array()
        .describe('List of rewards associated with the subscription.'),
      'tier?': type(
        type({
          'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
          'createdAt?': type('string').describe('Timestamp when the tier was assigned.'),
          'groupId?': type('string').describe(
            'Unique identifier of the group associated with the tier.',
          ),
          'groupName?': type('string').describe('Name of the group associated with the tier.'),
          'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
          'meta?': type({ '[string]': 'unknown' }).describe(
            'Additional metadata related to the tier.',
          ),
          'tierId?': type('string').describe('Unique identifier of the tier.'),
          'tierName?': type('string').describe('Name of the tier.'),
          'updatedAt?': type('string').describe('Timestamp when the tier was last updated'),
        }),
      )
        .array()
        .describe('List of tier assignments for the subscription.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyConfigProgramsPidContactCid = os
  .route({
    method: 'DELETE',
    path: '/loyalty/config/programs/{pid}/contact/{cid}',
    tags: ['Program'],
    summary: 'Delete subscription',
    description: 'Delete subscription for a contact',
    successStatus: 204,
    successDescription: 'Successfully deleted subscription.',
  })
  .input(
    type({
      pid: type('string.uuid'),
      cid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyConfigProgramsPidPublish = os
  .route({
    method: 'POST',
    path: '/loyalty/config/programs/{pid}/publish',
    tags: ['Program'],
    summary: 'Publish loyalty program',
    description: 'Publishes loyalty program',
    successDescription: 'Successfully published loyalty program.',
  })
  .input(type({ pid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyConfigProgramsPidSubscriptionMembers = os
  .route({
    method: 'POST',
    path: '/loyalty/config/programs/{pid}/subscription-members',
    tags: ['Program'],
    summary: 'Create subscription member',
    description: 'Add member to a subscription',
    successDescription: 'Successfully added subscription member.',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'contactId?': type('number.integer').describe(
        'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
      ),
      'loyaltySubscriptionId?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Required if ContactId is not provided, max length 64'),
      memberContactIds: type('number.integer[]')
        .and(type('unknown[] >= 1'))
        .describe('Required, each item must be greater than or equal to 1'),
    }),
  )
  .output(
    type({
      'organizationId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the organization.'),
      'ownerContactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the subscription owner.'),
      'memberContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of unique member contact IDs.'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription member was created.'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription member was last updated.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyConfigProgramsPidSubscriptionMembers = os
  .route({
    method: 'DELETE',
    path: '/loyalty/config/programs/{pid}/subscription-members',
    tags: ['Program'],
    summary: 'Delete subscription member',
    description: 'Deletes member from a subscription',
    successStatus: 204,
    successDescription: 'Successfully deleted subscription member.',
  })
  .input(type({ pid: type('string.uuid'), memberContactIds: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyConfigProgramsPidSubscriptions = os
  .route({
    method: 'POST',
    path: '/loyalty/config/programs/{pid}/subscriptions',
    tags: ['Program'],
    summary: 'Create subscription',
    description: 'Subscribes to a loyalty program',
    successDescription: 'Successfully created subscription.',
  })
  .input(
    type({
      pid: type('string.uuid'),
      contactId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Required contact ID; must be greater than 0.'),
      'loyaltySubscriptionId?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Optional subscription ID (max length 64).'),
      'creationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Optional metadata associated with the subscription.',
      ),
    }),
  )
  .output(
    type({
      'organizationId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the organization.'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Unique identifier of the loyalty program.',
      ),
      'versionId?': type('number.integer').describe('Version number of the subscription.'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the contact.'),
      'loyaltySubscriptionId?': type('string').describe('Unique identifier of the subscription.'),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Metadata associated with the subscription.',
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription was created.'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription was last updated.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyOfferProgramsPidCodePoolsCpidCodesCount = os
  .route({
    method: 'GET',
    path: '/loyalty/offer/programs/{pid}/code-pools/{cpid}/codes-count',
    tags: ['Reward'],
    summary: 'Get code count',
    description: 'Get code count',
    successDescription: 'Code count successfully fetched',
  })
  .input(type({ pid: type('string.uuid'), cpid: type('string.uuid') }))
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of codes'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyOfferProgramsPidOffers = os
  .route({
    method: 'GET',
    path: '/loyalty/offer/programs/{pid}/offers',
    tags: ['Reward'],
    summary: 'Get Reward Page API',
    description: 'Returns a reward page',
    successDescription: 'Reward list successfully retrieved',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': type('string'),
      'version?': type("'active' | 'draft'"),
    }),
  )
  .output(
    type({
      'items?': type(
        type({
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward was created'),
          'endDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward attribution ended'),
          'id?': type('string.uuid').describe('Unique identifier for the reward'),
          'loyaltyProgramId?': type('string.uuid').describe(
            'Loyalty Program to which current reward is associated',
          ),
          'name?': type('string').describe('Name of the reward'),
          'publicImage?': type('string').describe('Public image of the reward'),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward attribution started'),
          'state?': type('string').describe('State of the reward'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward attribution was updated'),
        }),
      )
        .array()
        .describe('Items for the current reward'),
      'totalCount?': type('number.integer').describe(
        'Count of the associated parameter in current reward',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyOfferProgramsPidOffers = os
  .route({
    method: 'POST',
    path: '/loyalty/offer/programs/{pid}/offers',
    tags: ['Reward'],
    summary: 'Create a reward',
    description: 'Creates a new reward in the loyalty program.',
    successDescription: 'Reward successfully created',
  })
  .input(
    type({
      pid: type('string.uuid'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Internal name of the reward'),
      'publicDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Public facing description of the reward'),
      'publicImage?': type('string.url').describe('URL of the public image for the reward'),
      'publicName?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Public facing name of the reward'),
    }),
  )
  .output(
    type({
      'id?': type('string.uuid').describe('Unique identifier for the reward'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Loyalty program to which the reward belongs',
      ),
      'name?': type('string').describe('Name of the reward'),
      'publicDescription?': type('string').describe('Public description of the reward'),
      'publicImage?': type('string').describe('Public image URL of the reward'),
      'publicName?': type('string').describe('Public name of the reward'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the reward was created'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the reward was last updated'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyOfferProgramsPidRewardsAttribute = os
  .route({
    method: 'POST',
    path: '/loyalty/offer/programs/{pid}/rewards/attribute',
    tags: ['Reward'],
    summary: 'Create a voucher',
    description: 'Create a voucher and attribute it to a specific membership.',
    successDescription: 'Voucher successfully created',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'code?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Code generated to attribute reward to a contact'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Contact to attribute the reward'),
      'expirationDate?': type('string').describe('Reward expiration date'),
      'loyaltySubscriptionId?': type('string').describe(
        'One of contactId or loyaltySubscriptionId is required',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Offer meta information (key/value object)',
      ),
      rewardId: type('string.uuid').describe('Reward id'),
      'value?': type('number >= 0.01 & number <= 99999999.99').describe(
        'Value of the selected reward config',
      ),
      'validFrom?': type('string').describe(
        "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
      ),
    }),
  )
  .output(
    type({
      'code?': type('string').describe('Generated code'),
      'consumedAt?': type('string').describe('Timestamp for when this reward was consumed'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the contact that attributed the reward'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp for when this reward was created'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration date of the reward'),
      'id?': type('string.uuid').describe('Unique identifier'),
      'loyaltyProgramId?': type('string').describe(
        'Loyalty Program Id to which attributed reward belongs',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe('Additional data to define the reward'),
      'rewardId?': type('string').describe('Unique identifier for the reward'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp for when this reward was updated'),
      'value?': type('number').describe('Value of the selected reward config'),
      'validFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date from which the voucher becomes valid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyOfferProgramsPidRewardsRedeem = os
  .route({
    method: 'POST',
    path: '/loyalty/offer/programs/{pid}/rewards/redeem',
    tags: ['Reward'],
    summary: 'Create redeem voucher request',
    description: 'Creates a request to redeem a voucher.',
    successDescription: 'Redeem request successfully created',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'attributedRewardId?': type('string.uuid').describe(
        'Unique identifier for the attributed reward',
      ),
      'code?': type('string').describe('Redemption code for the reward'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Unique identifier for the contact'),
      'loyaltySubscriptionId?': type('string').describe('Identifier for the loyalty subscription'),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Additional metadata associated with the redeem request',
      ),
      'order?': type({
        'amount?': type('number').describe('Total amount of the order'),
        'billing?': type({
          'address?': type('string').describe('Address of the user'),
          'city?': type('string').describe('City of the user'),
          'countryCode?': type('string').describe('Country code of the user'),
          'paymentMethod?': type('string').describe('Payment method opted by the user'),
          'phone?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Phone number of the user'),
          'postCode?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Postal Code of user's location"),
          'region?': type('string').describe('Region where user resides'),
        }).describe('Billing information for the order'),
        'contact_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the contact'),
        'coupons?': type('string[]').describe('List of coupon codes applied to the order'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the order was created'),
        'email?': type('string.email').describe('Email address associated with the order'),
        'id?': type('string').describe('Unique identifier for the order'),
        'identifiers?': type({
          'ext_id?': type('string').describe('External identifier for the order'),
          'loyalty_subscription_id?': type('string').describe(
            'Identifier for the loyalty subscription',
          ),
        }).describe('Additional identifiers for the order'),
        'products?': type(
          type({
            'category?': type('string[]').describe('List of categories the product belongs to'),
            'price?': type('number').describe('Price of the product'),
            'productId?': type('string').describe('Unique identifier for the product'),
            'quantity?': type('number').describe('Quantity of the product'),
            'variantId?': type('string').describe('Identifier for the product variant'),
          }),
        )
          .array()
          .describe('List of products in the order'),
        'status?': type('string').describe('Current status of the order'),
        'storeId?': type('string').describe('Identifier for the store where the order was placed'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the order was last updated'),
      }).describe('Order details for the redemption'),
      'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
      'ttl?': type('number.integer >= 1').describe(
        'Time to live in seconds for the redemption request',
      ),
      'autoComplete?': type('boolean').describe(
        'Whether the redemption should be automatically completed',
      ),
    }),
  )
  .output(RedeemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyOfferProgramsPidRewardsRedeemTidComplete = os
  .route({
    method: 'POST',
    path: '/loyalty/offer/programs/{pid}/rewards/redeem/{tid}/complete',
    tags: ['Reward'],
    summary: 'Complete redeem voucher request',
    description: 'Completes voucher redeem request.',
    successDescription: 'Voucher Redeem completed',
  })
  .input(type({ pid: type('string.uuid'), tid: type('string') }))
  .output(RedeemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyOfferProgramsPidRewardsRevoke = os
  .route({
    method: 'DELETE',
    path: '/loyalty/offer/programs/{pid}/rewards/revoke',
    tags: ['Reward'],
    summary: 'Revoke vouchers',
    description: 'Revoke attributed vouchers.',
    successStatus: 204,
    successDescription: 'Successful revocation of voucher',
  })
  .input(type({ pid: type('string.uuid'), 'attributedRewardIds?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyOfferProgramsPidRewardsValidate = os
  .route({
    method: 'POST',
    path: '/loyalty/offer/programs/{pid}/rewards/validate',
    tags: ['Reward'],
    summary: 'Validate a reward',
    description: 'Validates a reward.',
    successDescription: 'Reward successfully validated',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'attributedRewardId?': type('string.uuid').describe(
        'Unique identifier for the attributed reward',
      ),
      'code?': type('string').describe('Validation code for the reward'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Unique identifier for the contact'),
      'loyaltySubscriptionId?': type('string').describe('Identifier for the loyalty subscription'),
      'pointOfSellId?': type('string').describe('Identifier for the point of sale'),
      'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
    }),
  )
  .output(
    type({ 'authorize?': type('boolean').describe('Boolean value to authorize a reward or not') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyOfferProgramsPidRewardsRid = os
  .route({
    method: 'GET',
    path: '/loyalty/offer/programs/{pid}/rewards/{rid}',
    tags: ['Reward'],
    summary: 'Get reward information',
    description: 'Returns reward information.',
    successDescription: 'Successful retrieval of reward data',
  })
  .input(
    type({
      pid: type('string.uuid'),
      rid: type('string.uuid'),
      'version?': type("'active' | 'draft'"),
    }),
  )
  .output(
    type({
      'attributionPerConsumer?': type('number.integer').describe(
        'Maximum number of times a consumer can be attributed this reward',
      ),
      'balanceDefinitionId?': type('string.uuid').describe(
        'Unique identifier for the balance definition',
      ),
      'code?': type('string').describe('Unique code for the reward'),
      'codeCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Total number of codes generated'),
      'codeGeneratorId?': type('string.uuid').describe('Unique identifier for the code generator'),
      'codePoolId?': type('string.uuid').describe('Unique identifier for the code pool'),
      'config?': type('string').describe('Configuration settings for the reward'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the reward was created'),
      'disabledAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Disabled date of the reward'),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End date of the reward validity'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration date of the reward'),
      'expirationModifier?': type("'startOfPeriod' | 'endOfPeriod' | 'noModification'").describe(
        'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
      ),
      'expirationUnit?': type('string').describe(
        "Unit of time for the rewards's availability (e.g., day/week/month/year).",
      ),
      'expirationValue?': type('number.integer').describe(
        'Number of days/weeks/month/year for reward expiry',
      ),
      'generator?': type({
        'createdAt?': type('string').describe('Timestamp when the reward was created'),
        'description?': type('string').describe('Public facing description of the reward'),
        'id?': type('string.uuid').describe('Unique identifier for the reward'),
        'name?': type('string').describe('Name of the reward'),
        'pattern?': type('string').describe('Generated pattern'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the reward was created'),
      }).describe('object'),
      'id?': type('string.uuid').describe('Unique identifier for the reward'),
      'limits?': type(
        type({
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward limit was created'),
          'durationUnit?': type('string').describe(
            "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
          ),
          'durationValue?': type('number.integer').describe(
            'Number of days/weeks/month/year for reward limit',
          ),
          'limitValue?': type('number.integer').describe('Value of the limit'),
          'rewardLimitId?': type('string').describe('Unique identifier for the reward limit'),
          'slidingSchedule?': type('boolean').describe(
            'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
          ),
          'type?': type('string').describe('Type of reward'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward limit was created'),
        }),
      )
        .array()
        .describe('Attribution / Redeem Limits for the reward'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Id of the loyalty program to which the current reward belongs to',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe('Additional data for reward definition'),
      'name?': type('string').describe('Name of the reward'),
      'products?': type(
        type({
          'createdAt?': type('string').describe('Timestamp when the product was created'),
          'imageRef?': type('string').describe('URL of the product image'),
          'productId?': type('string').describe('Unique identifier for the product'),
          'value?': type('string').describe('string'),
        }),
      )
        .array()
        .describe('Selected products for reward definition'),
      'publicDescription?': type('string').describe('Public description for the reward'),
      'publicImage?': type('string').describe('Public Image for the reward'),
      'publicName?': type('string').describe('Public name for the reward'),
      'redeemPerConsumer?': type('number.integer').describe(
        'Defines the redeem limit for the consumer',
      ),
      'redeemRules?': type('string[]').describe('Rules defined to redeem a reward'),
      'rewardConfigs?': type({
        'attribution?': type('string').describe('Attribution config of the reward'),
        'code?': type('string').describe('Code config of the reward'),
        'value?': type('string').describe('Value config of the reward'),
      }).describe('object'),
      'rule?': type({
        'condition?': RuleConditionResponseSchema.describe('Selected rule condition'),
        'createdAt?': type('string').describe('Timestamp when the rule was created'),
        'description?': type('string').describe('Description of the rule'),
        'event?': type({
          'name?': type('string').describe('Name of the event'),
          'source?': type('string').describe('Source of the event'),
        }).describe('Selected event in the rule'),
        'isInternal?': type('boolean').describe(
          "Metric to identify if it's an internal rule or not",
        ),
        'loyaltyProgramId?': type('string').describe(
          'Loyalty Program id to which current rule is associated',
        ),
        'loyaltyVersionId?': type('number.integer').describe(
          'Loyalty Version id to which current rule is associated',
        ),
        'meta?': type('unknown').describe('Additional data to define the rule'),
        'name?': type('string').describe('Rule name'),
        'results?': type(
          type({
            'action?': type('string').describe('Action for the defined rule'),
            'parameters?': type(
              type({
                'name?': type('string').describe('Name of the rule'),
                'value?': ValueResponseSchema.describe(
                  'Selected value of the parameter to define the rule',
                ),
              }),
            )
              .array()
              .describe('Parameters to define the reward'),
            'service?': type('string').describe('Selected service to define the reward'),
          }),
        )
          .array()
          .describe('Results of the rule definition'),
        'ruleId?': type('string').describe('Unique identifier for the rule'),
        'ruleType?': type('string').describe('Type of the rule'),
        'updatedAt?': type('string').describe('Timestamp when the rule was updated'),
      }).describe('Rule to define the reward'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start date of attribution of the reward'),
      'subtractBalanceDefinitionId?': type('string').describe(
        'Id of the selected balance while redeeming / attributing a reward',
      ),
      'subtractBalanceStrategy?': type('string').describe(
        'Strategy of the Balance while redeeming / attributing a reward',
      ),
      'subtractBalanceValue?': type('number.integer').describe(
        'Amount of balance to be selected while redeeming / attributing a reward',
      ),
      'subtractTotalBalance?': type('boolean').describe(
        'Value to indicate to subtract full balance or not',
      ),
      'totalAttribution?': type('number.integer').describe(
        'Defines the limit to which a consumer can attribute a reward',
      ),
      'totalRedeem?': type('number.integer').describe(
        'Defines the limit to which a consumer can redeem a reward',
      ),
      'triggerId?': type('string').describe('Id of the Rule to be updated for that reward'),
      'unit?': type('string').describe('Selected unit of the balance'),
      'updatedAt?': type('string').describe('Timestamp for when this reward was last updated.'),
      'value?': type('number').describe('Value of metric in selected config for reward definition'),
      'valueType?': type('string').describe('Type of config selected for reward definition'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyOfferProgramsPidVouchers = os
  .route({
    method: 'GET',
    path: '/loyalty/offer/programs/{pid}/vouchers',
    tags: ['Reward'],
    summary: 'Get voucher for a contact',
    description: 'Get voucher for a contact',
    successDescription: 'Voucher list successfully retrieved',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type("'asc' | 'desc'"),
      'sortField?': type("'updatedAt' | 'createdAt'"),
      contactId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'metadata_key_value?': type('string'),
      'rewardId?': type('string'),
    }),
  )
  .output(
    type({
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contact id associated with the current reward'),
      'contactRewards?': type(
        type({
          'code?': type('string').describe('Generated code'),
          'consumedAt?': type('string').describe('Timestamp when the reward limit was consumed'),
          'createdAt?': type('string').describe('Timestamp when the reward limit was created'),
          'expirationDate?': type('string').describe('Reward expiration date'),
          'id?': type('string').describe('Unique identifier for the contact'),
          'meta?': type({ '[string]': 'unknown' }).describe('Additional data for the reward'),
          'rewardId?': type('string').describe('Unique identifier for the reward'),
          'unit?': type('string').describe('Unit of the balance selected in the reward definition'),
          'updatedAt?': type('string').describe('Timestamp when the reward limit was updated'),
          'value?': type('number').describe('Value of the selected reward config'),
          'validFrom?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date from which the voucher becomes valid'),
        }),
      )
        .array()
        .describe('List of all the rewards for current contact'),
      'count?': type('number.integer').describe(
        'Count of the rewards associated with the current contact',
      ),
      'loyaltyProgramId?': type('string').describe('Loyalty Program Id for the contact'),
      'loyaltySubscriptionId?': type('string').describe('Loyalty Subscription Id for the contact'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyTierProgramsPidContactsCidTiersTid = os
  .route({
    method: 'POST',
    path: '/loyalty/tier/programs/{pid}/contacts/{cid}/tiers/{tid}',
    tags: ['Tier'],
    summary: 'Assign a tier',
    description: 'Manually assigns a tier to a specific membership.',
    successDescription: 'Tier successfully assigned to membership',
  })
  .input(type({ pid: type('string.uuid'), cid: type('string.uuid'), tid: type('string.uuid') }))
  .output(
    type({
      'contactId?': type('number.integer').describe('Contact to which the tier is assigned'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'groupId?': type('string.uuid').describe('Group Id to which the tier is associated'),
      'id?': type('string.uuid').describe('Unique identifier for the assigned tier'),
      'loyaltyProgramId?': type('string.uuid').describe('Associated loyalty program Id'),
      'meta?': type({ '[string]': 'unknown' }).describe('object'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyTierProgramsPidTierGroups = os
  .route({
    method: 'GET',
    path: '/loyalty/tier/programs/{pid}/tier-groups',
    tags: ['Tier'],
    summary: 'List tier groups',
    description: 'Returns the list of tier groups defined within the loyalty program.',
    successDescription: 'Tier group list successfully retrieved',
  })
  .input(type({ pid: type('string.uuid'), 'version?': type("'active' | 'draft'") }))
  .output(type({ 'items?': type(TierGroupSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyTierProgramsPidTierGroups = os
  .route({
    method: 'POST',
    path: '/loyalty/tier/programs/{pid}/tier-groups',
    tags: ['Tier'],
    summary: 'Create a tier group',
    description:
      'Creates a new tier group in a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
    successDescription: 'Tier group successfully created',
  })
  .input(
    type({
      pid: type('string.uuid'),
      'downgradeStrategy?': type(
        "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
      ).describe(
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      ),
      name: type('string').describe('Name of the tier group'),
      'meta?': type({
        'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
        '+': 'delete',
      }).describe('Additional metadata for the tier group.'),
      'tierOrder?': type('string[]').describe('Order of the tiers in the group in ascending order'),
      'upgradeStrategy?': type(
        "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
      ).describe(
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      ),
      'upgradeSchedule?': type({
        'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
        'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Duration unit for the schedule.',
        ),
        'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
          'Modifier for the duration.',
        ),
        'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
      }).describe(
        'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
      ),
      'downgradeSchedule?': type({
        'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
        'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Duration unit for the schedule.',
        ),
        'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
          'Modifier for the duration.',
        ),
        'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
      }).describe(
        'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
      ),
    }),
  )
  .output(TierGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyTierProgramsPidTierGroupsGid = os
  .route({
    method: 'GET',
    path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
    tags: ['Tier'],
    summary: 'Get tier group',
    description: 'Returns tier group information.',
    successDescription: 'Tier group information successfully retrieved',
  })
  .input(
    type({
      pid: type('string.uuid'),
      gid: type('string.uuid'),
      'version?': type("'active' | 'draft'"),
    }),
  )
  .output(TierGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoyaltyTierProgramsPidTierGroupsGid = os
  .route({
    method: 'PUT',
    path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
    tags: ['Tier'],
    summary: 'Update tier group',
    description:
      'Updates a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
    successDescription: 'Tier group successfully updated',
  })
  .input(
    type({
      pid: type('string.uuid'),
      gid: type('string.uuid'),
      downgradeStrategy: type(
        "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
      ).describe(
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      ),
      name: type('string').describe('Name of the tier group'),
      'meta?': type({
        'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
        '+': 'delete',
      }).describe('Additional metadata for the tier group.'),
      tierOrder: type('string.uuid[]').describe(
        'Order of the tiers in the group in ascending order',
      ),
      upgradeStrategy: type("'real_time' | 'membership_anniversary' | 'tier_anniversary'").describe(
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      ),
    }),
  )
  .output(TierGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyTierProgramsPidTierGroupsGid = os
  .route({
    method: 'DELETE',
    path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
    tags: ['Tier'],
    summary: 'Delete tier group',
    description:
      'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
    successStatus: 204,
    successDescription: 'Tier group successfully deleted',
  })
  .input(type({ pid: type('string.uuid'), gid: type('string.uuid') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoyaltyTierProgramsPidTierGroupsGidTiers = os
  .route({
    method: 'POST',
    path: '/loyalty/tier/programs/{pid}/tier-groups/{gid}/tiers',
    tags: ['Tier'],
    summary: 'Create a tier',
    description:
      'Creates a new tier in a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
    successDescription: 'Tier successfully created',
  })
  .input(
    type({
      pid: type('string.uuid'),
      gid: type('string.uuid'),
      accessConditions: type(
        type({
          'balanceDefinitionId?': type('string.uuid').describe(
            'Balance definition identifier for accessing the tier',
          ),
          'minimumValue?': type('number.integer').describe(
            'Minimum value required to access the tier',
          ),
        }),
      ).array(),
      'imageRef?': type('string').describe('Image of the tier'),
      name: type('string').describe('Name of the tier to be created'),
      'tierRewards?': type(
        type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
      ).array(),
    }),
  )
  .output(TierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoyaltyTierProgramsPidTiers = os
  .route({
    method: 'GET',
    path: '/loyalty/tier/programs/{pid}/tiers',
    tags: ['Tier'],
    summary: 'List tiers',
    description: 'Returns the list of tiers defined within the loyalty program.',
    successDescription: 'Tier list successfully retrieved',
  })
  .input(type({ pid: type('string.uuid'), 'version?': type("'active' | 'draft'") }))
  .output(type({ 'items?': type(TierSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoyaltyTierProgramsPidTiersTid = os
  .route({
    method: 'PUT',
    path: '/loyalty/tier/programs/{pid}/tiers/{tid}',
    tags: ['Tier'],
    summary: 'Update tier',
    description:
      'Modifies an existing tier for the specified tier group *(The changes will take effect with the next publication of the loyalty program)*',
    successDescription: 'Tier successfully updated',
  })
  .input(
    type({
      pid: type('string.uuid'),
      tid: type('string.uuid'),
      accessConditions: type(
        type({
          'balanceDefinitionId?': type('string.uuid').describe(
            'Balance definition identifier for accessing the tier',
          ),
          'minimumValue?': type('number.integer').describe(
            'Minimum value required to access the tier',
          ),
        }),
      ).array(),
      'imageRef?': type('string').describe('Image of the tier'),
      name: type('string').describe('Name of the tier to be created'),
      tierRewards: type(
        type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
      ).array(),
    }),
  )
  .output(TierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoyaltyTierProgramsPidTiersTid = os
  .route({
    method: 'DELETE',
    path: '/loyalty/tier/programs/{pid}/tiers/{tid}',
    tags: ['Tier'],
    summary: 'Delete tier',
    description:
      'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
    successStatus: 204,
    successDescription: 'Tier successfully deleted',
  })
  .input(type({ pid: type('string.uuid'), tid: type('string.uuid') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
