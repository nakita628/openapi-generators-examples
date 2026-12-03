import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      sortField: v.optional(v.literal('createdAt')),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      contactId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      balanceDefinitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeInternal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Total number of active balances.'),
          ),
          loyaltyProgramId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier of the loyalty program.'),
          ),
          contactId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unique identifier of the contact.'),
          ),
          balanceDefinitionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier of the balance definition.'),
          ),
          activeBalances: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier of the balance entry.'),
                  ),
                  amount: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Current balance amount.'),
                  ),
                  createdAt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Timestamp when the balance was created.'),
                  ),
                  expiresAt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Timestamp when the balance expires (if applicable).'),
                  ),
                }),
              ),
            ),
            v.description('List of active balances.'),
          ),
        }),
      ),
      v.description('Active balance response for a specific contact and balance definition.'),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sortField: v.optional(
        v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
    }),
  )
  .output(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(BalanceDefinitionSchema),
          v.description('list of balance definitions'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      balanceAvailabilityDurationModifier: v.optional(
        v.pipe(
          v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
          v.description('Defines when the balance expires within the selected duration.'),
        ),
      ),
      balanceAvailabilityDurationUnit: v.optional(
        v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description('Unit of time for balance validity.'),
        ),
      ),
      balanceAvailabilityDurationValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of time units before the balance expires.'),
        ),
      ),
      balanceExpirationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
          ),
        ),
      ),
      balanceOptionAmountOvertakingStrategy: v.optional(
        v.pipe(
          v.picklist(['strict', 'partial']),
          v.description('Defines whether partial credit is allowed when reaching max balance.'),
        ),
      ),
      balanceOptionCreditRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Defines rounding strategy for credit transactions.'),
        ),
      ),
      balanceOptionDebitRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Defines rounding strategy for debit transactions.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Short description of the balance definition.'),
        ),
      ),
      imageRef: v.optional(
        v.pipe(v.string(), v.description('URL of an optional image reference.')),
      ),
      maxAmount: v.optional(v.pipe(v.number(), v.description('Maximum allowable balance amount.'))),
      maxCreditAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum credit allowed per operation.')),
      ),
      maxDebitAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
      ),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              isInternal: v.pipe(
                v.boolean(),
                v.description('Indicates whether the balance definition is internal.'),
              ),
            }),
          ),
          v.description('Additional metadata for the balance definition.'),
          v.metadata({ examples: [{ isInternal: true }] }),
        ),
      ),
      minAmount: v.optional(v.pipe(v.number(), v.description('Minimum allowable balance amount.'))),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Name of the balance definition.'),
      ),
      unit: v.pipe(
        v.picklist([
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
        ]),
        v.description('Unit of balance measurement.'),
      ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      balanceAvailabilityDurationModifier: v.optional(
        v.pipe(
          v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
          v.description('Defines when the balance expires within the selected duration.'),
        ),
      ),
      balanceAvailabilityDurationUnit: v.optional(
        v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description('Unit of time for balance validity.'),
        ),
      ),
      balanceAvailabilityDurationValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of time units before the balance expires.'),
        ),
      ),
      balanceExpirationDate: v.optional(
        v.pipe(
          v.string(),
          v.description('Expiration date (`dd/mm` format) or empty if not applicable.'),
        ),
      ),
      balanceOptionAmountOvertakingStrategy: v.optional(
        v.pipe(
          v.picklist(['strict', 'partial']),
          v.description('Defines whether partial credit is allowed when reaching max balance.'),
        ),
      ),
      balanceOptionCreditRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Rounding strategy for credit transactions.'),
        ),
      ),
      balanceOptionDebitRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Rounding strategy for debit transactions.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Short description of the balance definition.'),
        ),
      ),
      imageRef: v.optional(
        v.pipe(v.string(), v.description('URL of an optional image reference.')),
      ),
      maxAmount: v.optional(v.pipe(v.number(), v.description('Maximum allowable balance amount.'))),
      maxCreditAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum credit allowed per operation.')),
      ),
      maxDebitAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
      ),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              isInternal: v.pipe(
                v.boolean(),
                v.description('Indicates whether the balance definition is internal.'),
              ),
            }),
          ),
          v.description('Optional metadata for the balance definition.'),
          v.metadata({ examples: [{ isInternal: true }] }),
        ),
      ),
      minAmount: v.optional(v.pipe(v.number(), v.description('Minimum allowable balance amount.'))),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Name of the balance definition.'),
      ),
      unit: v.pipe(
        v.picklist([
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
        ]),
        v.description('Unit of balance measurement.'),
      ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      constraintType: v.pipe(
        v.picklist(['transaction', 'amount']),
        v.description('Defines whether the limit applies to transaction count or amount.'),
      ),
      durationUnit: v.pipe(
        v.picklist(['day', 'week', 'month', 'year']),
        v.description('Unit of time for which the limit is applicable.'),
      ),
      durationValue: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of time units for the balance limit.'),
      ),
      slidingSchedule: v.optional(
        v.pipe(v.boolean(), v.description('Determines if the limit resets on a rolling schedule.')),
      ),
      transactionType: v.pipe(
        v.picklist(['credit', 'debit']),
        v.description('Specifies whether the limit applies to credit or debit transactions.'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum allowed value for the specified constraint type.'),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      blid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      blid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      constraintType: v.pipe(
        v.picklist(['transaction', 'amount']),
        v.description('Defines whether the limit applies to transaction count or amount.'),
      ),
      durationUnit: v.pipe(
        v.picklist(['day', 'week', 'month', 'year']),
        v.description('Unit of time for which the limit is applicable.'),
      ),
      durationValue: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of time units for the balance limit.'),
      ),
      slidingSchedule: v.optional(
        v.pipe(v.boolean(), v.description('Determines if the limit resets on a rolling schedule.')),
      ),
      transactionType: v.pipe(
        v.picklist(['credit', 'debit']),
        v.description('Specifies whether the limit applies to credit or debit transactions.'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum allowed value for the specified constraint type.'),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      blid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeInternal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      sortField: v.optional(v.picklist(['updatedAt', 'value'])),
      balanceDefinitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        balanceDefinitionId: v.string(),
        balances: v.array(
          v.partial(
            v.object({
              contactId: v.pipe(v.number(), v.integer()),
              loyaltySubscriptionId: v.string(),
              updatedAt: v.string(),
              value: v.number(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        loyaltyProgramId: v.string(),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      amount: v.pipe(v.number(), v.description('Order amount (must be non-zero).')),
      balanceDefinitionId: v.pipe(
        v.string(),
        v.description('Unique identifier (UUID) of the associated balance definition.'),
      ),
      contactId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Unique identifier of the contact placing the order (must be ≥ 1).'),
      ),
      dueAt: v.pipe(
        v.string(),
        v.description('RFC3339 timestamp specifying when the order is due.'),
      ),
      expiresAt: v.optional(
        v.pipe(v.string(), v.description('Optional RFC3339 timestamp defining order expiration.')),
      ),
      meta: v.optional(
        v.pipe(v.any(), v.description('Optional metadata associated with the order.')),
      ),
      source: v.pipe(
        v.picklist(['engine', 'user']),
        v.description('Specifies the origin of the order.'),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        amount: v.pipe(v.number(), v.description('Order amount (must not be zero).')),
        balanceDefinitionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional unique identifier (UUID) of the associated balance definition.',
            ),
          ),
        ),
        contactId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Unique identifier of the contact placing the order (must be ≥ 1).'),
        ),
        createdAt: v.pipe(
          v.string(),
          v.description('RFC3339 timestamp indicating when the order was created.'),
        ),
        dueAt: v.pipe(
          v.string(),
          v.description('RFC3339 timestamp specifying when the order is due in the future.'),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional RFC3339 timestamp defining order expiration in the future.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Unique identifier for the balance order.')),
        ),
        loyaltyProgramId: v.pipe(
          v.string(),
          v.description('Unique identifier of the loyalty program associated with the order.'),
        ),
        meta: v.optional(
          v.pipe(v.any(), v.description('Optional metadata associated with the order.')),
        ),
        processedAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional RFC3339 timestamp indicating when the order was processed.'),
          ),
        ),
        transactionid: v.optional(
          v.pipe(v.string(), v.description('Optional reference to the associated transaction ID.')),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.description('RFC3339 timestamp indicating the last update to the order.'),
        ),
      }),
      v.description(
        'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
      ),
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
    v.object({
      cid: v.string(),
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeInternal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        loyaltyProgramId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the loyalty program.'),
        ),
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unique identifier of the contact.'),
        ),
        balance: v.pipe(
          v.array(
            v.partial(
              v.object({
                balanceDefinitionId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Balance definition ID.'),
                ),
                value: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Aggregate balance value for this definition.'),
                ),
              }),
            ),
          ),
          v.description('Aggregate balance per balance definition.'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      balanceDefinitionId: v.pipe(
        v.string(),
        v.description(
          'Unique identifier (UUID) of the balance definition associated with the new balance.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the balance.'),
        ),
        amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The current amount available in the balance.'),
        ),
        loyaltyProgramId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Loyalty program ID.'),
        ),
        organizationId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Organization ID.'),
        ),
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Contact ID.'),
        ),
        balanceDefinitionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Balance definition ID.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of when the balance was created.'),
        ),
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration timestamp of the balance.'),
        ),
        consumedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of when the balance was last consumed.'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      sortField: v.optional(v.optional(v.literal('createdAt'), 'createdAt')),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      contactId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      balanceDefinitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.optional(v.picklist(['draft', 'completed', 'rejected', 'cancelled', 'expired'])),
      transactionType: v.optional(v.picklist(['credit', 'debit'])),
      loyaltySubscriptionId: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          balanceDefinitionId: v.pipe(
            v.string(),
            v.description('Unique identifier of the associated balance definition.'),
          ),
          contactId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique identifier of the contact related to the transactions.'),
          ),
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of transactions in the history.'),
          ),
          loyaltyProgramId: v.pipe(
            v.string(),
            v.description('Unique identifier of the associated loyalty program.'),
          ),
          transactionHistory: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    amount: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The transaction amount.'),
                    ),
                    transactionType: v.pipe(
                      v.picklist(['credit', 'debit']),
                      v.description('The type of the transaction.'),
                    ),
                    balanceExpirationDate: v.pipe(
                      v.string(),
                      v.description(
                        'Expiration date of the balance associated with this transaction.',
                      ),
                    ),
                    cancelledAt: v.pipe(
                      v.string(),
                      v.description('Timestamp when the transaction was canceled, if applicable.'),
                    ),
                    completedAt: v.pipe(
                      v.string(),
                      v.description('Timestamp when the transaction was successfully completed.'),
                    ),
                    createdAt: v.pipe(
                      v.string(),
                      v.description('Timestamp when the transaction was initiated.'),
                    ),
                    id: v.pipe(v.string(), v.description('Unique identifier of the transaction.')),
                    meta: v.pipe(
                      v.any(),
                      v.description('Optional metadata associated with the transaction.'),
                    ),
                    rejectReason: v.pipe(
                      v.string(),
                      v.description('Reason for rejection, if the transaction was declined.'),
                    ),
                    rejectedAt: v.pipe(
                      v.string(),
                      v.description('Timestamp when the transaction was rejected.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description(
                        'Current status of the transaction (e.g., pending, completed, rejected).',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Represents a record of a past transaction, including status and key timestamps.',
                ),
              ),
            ),
            v.description('List of past transactions associated with the balance.'),
          ),
        }),
      ),
      v.description(
        'Response containing transaction history details for a specific balance and contact.',
      ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      amount: v.pipe(
        v.number(),
        v.description(
          'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
        ),
      ),
      transactionType: v.optional(
        v.pipe(
          v.picklist(['credit', 'debit']),
          v.description(
            'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
          ),
        ),
      ),
      balanceDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier (UUID) of the associated balance definition.'),
      ),
      contactId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
          ),
        ),
      ),
      LoyaltySubscriptionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
          ),
        ),
      ),
      meta: v.optional(
        v.pipe(v.any(), v.description('Optional metadata associated with the transaction.')),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10)),
          v.description(
            'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
          ),
        ),
      ),
      eventTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
          ),
        ),
      ),
      autoComplete: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the transaction should be automatically completed.'),
        ),
      ),
      balanceExpiryInMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
          ),
        ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort_field: v.optional(v.picklist(['name', 'created_at', 'updated_at'])),
      sort: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(
    v.partial(
      v.object({
        items: v.pipe(v.array(LoyaltyProgramSchema), v.description('Loyalty Program list')),
      }),
    ),
  )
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
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Optional description of the loyalty program (max 256 chars).'),
        ),
      ),
      documentId: v.optional(v.pipe(v.string(), v.description('Optional unique document ID.'))),
      meta: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Optional metadata related to the loyalty program.'),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Required name of the loyalty program (max 128 chars).'),
      ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('Loyalty Program description'))),
      meta: v.optional(v.pipe(v.object({}), v.description('Loyalty Program meta data'))),
      name: v.pipe(v.string(), v.description('Loyalty Program name')),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('Loyalty Program description'))),
      meta: v.optional(v.pipe(v.object({}), v.description('Loyalty Program meta data'))),
      name: v.optional(v.pipe(v.string(), v.description('Loyalty Program name'))),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      contactId: v.optional(v.string()),
      params: v.optional(v.string()),
      loyaltySubscriptionId: v.optional(v.string()),
      includeInternal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        balance: v.pipe(
          v.partial(
            v.object({
              balances: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      balanceDefinitionId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the balance definition).'),
                      ),
                      balanceDefinitionName: v.pipe(
                        v.string(),
                        v.description('Name of the balance definition.'),
                      ),
                      value: v.pipe(v.number(), v.description('The amount of the balance.')),
                    }),
                  ),
                ),
                v.description('List of balance details associated with the contact.'),
              ),
              contactId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the contact.'),
              ),
              loyaltyProgramId: v.pipe(
                v.string(),
                v.description('Unique identifier of the loyalty program.'),
              ),
            }),
          ),
          v.description('Balance details for the subscription.'),
        ),
        loyaltyProgramName: v.pipe(v.string(), v.description('Name of the loyalty program.')),
        members: v.pipe(
          v.array(
            v.partial(
              v.object({
                createdAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the member was created.'),
                ),
                memberContactId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the member.'),
                ),
                updatedAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the member was last updated.'),
                ),
              }),
            ),
          ),
          v.description('List of members associated with the subscription.'),
        ),
        membership: v.pipe(
          v.partial(
            v.object({
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the subscription was created.'),
              ),
              loyaltySubscriptionId: v.pipe(
                v.string(),
                v.description('Unique identifier of the loyalty subscription.'),
              ),
              updatedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the subscription was last updated.'),
              ),
            }),
          ),
          v.description(
            'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
          ),
        ),
        reward: v.pipe(
          v.array(
            v.partial(
              v.object({
                code: v.pipe(v.string(), v.description('Reward code assigned to the contact.')),
                contactId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the contact.'),
                ),
                createdAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the reward was created.'),
                ),
                expirationDate: v.pipe(v.string(), v.description('Expiration date of the reward.')),
                id: v.pipe(v.string(), v.description('Unique identifier of the reward.')),
                loyaltyProgramId: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the loyalty program.'),
                ),
                meta: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description('Additional metadata related to the reward.'),
                ),
                publicDescription: v.pipe(
                  v.string(),
                  v.description(
                    'Customer-facing description of the reward, as configured on the reward definition.',
                  ),
                ),
                rewardId: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the reward definition.'),
                ),
                rewardName: v.pipe(
                  v.string(),
                  v.description(
                    'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                  ),
                ),
                unit: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                  ),
                ),
                updatedAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the reward was last updated.'),
                ),
                validFrom: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date from which the voucher becomes valid.'),
                ),
                value: v.pipe(
                  v.number(),
                  v.description(
                    "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                  ),
                ),
              }),
            ),
          ),
          v.description('List of rewards associated with the subscription.'),
        ),
        tier: v.pipe(
          v.array(
            v.partial(
              v.object({
                contactId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the contact.'),
                ),
                createdAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the tier was assigned.'),
                ),
                groupId: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the group associated with the tier.'),
                ),
                groupName: v.pipe(
                  v.string(),
                  v.description('Name of the group associated with the tier.'),
                ),
                loyaltyProgramId: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the loyalty program.'),
                ),
                meta: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description('Additional metadata related to the tier.'),
                ),
                tierId: v.pipe(v.string(), v.description('Unique identifier of the tier.')),
                tierName: v.pipe(v.string(), v.description('Name of the tier.')),
                updatedAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the tier was last updated'),
                ),
              }),
            ),
          ),
          v.description('List of tier assignments for the subscription.'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      contactId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
          ),
        ),
      ),
      loyaltySubscriptionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Required if ContactId is not provided, max length 64'),
        ),
      ),
      memberContactIds: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
        v.description('Required, each item must be greater than or equal to 1'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unique identifier of the organization.'),
        ),
        ownerContactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unique identifier of the subscription owner.'),
        ),
        memberContactIds: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('List of unique member contact IDs.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the subscription member was created.'),
        ),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the subscription member was last updated.'),
        ),
      }),
    ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      memberContactIds: v.string(),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Required contact ID; must be greater than 0.'),
      ),
      loyaltySubscriptionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Optional subscription ID (max length 64).'),
        ),
      ),
      creationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
          ),
        ),
      ),
      meta: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Optional metadata associated with the subscription.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unique identifier of the organization.'),
        ),
        loyaltyProgramId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the loyalty program.'),
        ),
        versionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Version number of the subscription.'),
        ),
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unique identifier of the contact.'),
        ),
        loyaltySubscriptionId: v.pipe(
          v.string(),
          v.description('Unique identifier of the subscription.'),
        ),
        meta: v.pipe(
          v.record(v.string(), v.any()),
          v.description('Metadata associated with the subscription.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the subscription was created.'),
        ),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the subscription was last updated.'),
        ),
      }),
    ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cpid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of codes'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      state: v.optional(v.optional(v.string(), 'all')),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
    }),
  )
  .output(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(
            v.partial(
              v.object({
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp for when this reward was created'),
                ),
                endDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp for when this reward attribution ended'),
                ),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Unique identifier for the reward'),
                ),
                loyaltyProgramId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Loyalty Program to which current reward is associated'),
                ),
                name: v.pipe(v.string(), v.description('Name of the reward')),
                publicImage: v.pipe(v.string(), v.description('Public image of the reward')),
                startDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp for when this reward attribution started'),
                ),
                state: v.pipe(v.string(), v.description('State of the reward')),
                updatedAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp for when this reward attribution was updated'),
                ),
              }),
            ),
          ),
          v.description('Items for the current reward'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of the associated parameter in current reward'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Internal name of the reward'),
      ),
      publicDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Public facing description of the reward'),
        ),
      ),
      publicImage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the public image for the reward'),
        ),
      ),
      publicName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Public facing name of the reward'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the reward'),
        ),
        loyaltyProgramId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Loyalty program to which the reward belongs'),
        ),
        name: v.pipe(v.string(), v.description('Name of the reward')),
        publicDescription: v.pipe(v.string(), v.description('Public description of the reward')),
        publicImage: v.pipe(v.string(), v.description('Public image URL of the reward')),
        publicName: v.pipe(v.string(), v.description('Public name of the reward')),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the reward was created'),
        ),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the reward was last updated'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Code generated to attribute reward to a contact'),
        ),
      ),
      contactId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Contact to attribute the reward'),
        ),
      ),
      expirationDate: v.optional(v.pipe(v.string(), v.description('Reward expiration date'))),
      loyaltySubscriptionId: v.optional(
        v.pipe(v.string(), v.description('One of contactId or loyaltySubscriptionId is required')),
      ),
      meta: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Offer meta information (key/value object)'),
        ),
      ),
      rewardId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Reward id'),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0.01), v.maxValue(99999999.99)),
          v.description('Value of the selected reward config'),
        ),
      ),
      validFrom: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('Generated code')),
        consumedAt: v.pipe(
          v.string(),
          v.description('Timestamp for when this reward was consumed'),
        ),
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the contact that attributed the reward'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp for when this reward was created'),
        ),
        expirationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the reward'),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier'),
        ),
        loyaltyProgramId: v.pipe(
          v.string(),
          v.description('Loyalty Program Id to which attributed reward belongs'),
        ),
        meta: v.pipe(
          v.record(v.string(), v.any()),
          v.description('Additional data to define the reward'),
        ),
        rewardId: v.pipe(v.string(), v.description('Unique identifier for the reward')),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp for when this reward was updated'),
        ),
        value: v.pipe(v.number(), v.description('Value of the selected reward config')),
        validFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date from which the voucher becomes valid'),
        ),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributedRewardId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the attributed reward'),
        ),
      ),
      code: v.optional(v.pipe(v.string(), v.description('Redemption code for the reward'))),
      contactId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Unique identifier for the contact'),
        ),
      ),
      loyaltySubscriptionId: v.optional(
        v.pipe(v.string(), v.description('Identifier for the loyalty subscription')),
      ),
      meta: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Additional metadata associated with the redeem request'),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.partial(
            v.object({
              amount: v.pipe(v.number(), v.description('Total amount of the order')),
              billing: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description('Address of the user')),
                    city: v.pipe(v.string(), v.description('City of the user')),
                    countryCode: v.pipe(v.string(), v.description('Country code of the user')),
                    paymentMethod: v.pipe(
                      v.string(),
                      v.description('Payment method opted by the user'),
                    ),
                    phone: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Phone number of the user'),
                    ),
                    postCode: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description("Postal Code of user's location"),
                    ),
                    region: v.pipe(v.string(), v.description('Region where user resides')),
                  }),
                ),
                v.description('Billing information for the order'),
              ),
              contact_id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Unique identifier for the contact'),
              ),
              coupons: v.pipe(
                v.array(v.string()),
                v.description('List of coupon codes applied to the order'),
              ),
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the order was created'),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address associated with the order'),
              ),
              id: v.pipe(v.string(), v.description('Unique identifier for the order')),
              identifiers: v.pipe(
                v.partial(
                  v.object({
                    ext_id: v.pipe(v.string(), v.description('External identifier for the order')),
                    loyalty_subscription_id: v.pipe(
                      v.string(),
                      v.description('Identifier for the loyalty subscription'),
                    ),
                  }),
                ),
                v.description('Additional identifiers for the order'),
              ),
              products: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      category: v.pipe(
                        v.array(v.string()),
                        v.description('List of categories the product belongs to'),
                      ),
                      price: v.pipe(v.number(), v.description('Price of the product')),
                      productId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the product'),
                      ),
                      quantity: v.pipe(v.number(), v.description('Quantity of the product')),
                      variantId: v.pipe(
                        v.string(),
                        v.description('Identifier for the product variant'),
                      ),
                    }),
                  ),
                ),
                v.description('List of products in the order'),
              ),
              status: v.pipe(v.string(), v.description('Current status of the order')),
              storeId: v.pipe(
                v.string(),
                v.description('Identifier for the store where the order was placed'),
              ),
              updatedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the order was last updated'),
              ),
            }),
          ),
          v.description('Order details for the redemption'),
        ),
      ),
      rewardId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the reward'),
        ),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Time to live in seconds for the redemption request'),
        ),
      ),
      autoComplete: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the redemption should be automatically completed'),
        ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tid: v.string(),
    }),
  )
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributedRewardIds: v.optional(v.string()),
    }),
  )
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributedRewardId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the attributed reward'),
        ),
      ),
      code: v.optional(v.pipe(v.string(), v.description('Validation code for the reward'))),
      contactId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Unique identifier for the contact'),
        ),
      ),
      loyaltySubscriptionId: v.optional(
        v.pipe(v.string(), v.description('Identifier for the loyalty subscription')),
      ),
      pointOfSellId: v.optional(
        v.pipe(v.string(), v.description('Identifier for the point of sale')),
      ),
      rewardId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the reward'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        authorize: v.pipe(v.boolean(), v.description('Boolean value to authorize a reward or not')),
      }),
    ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      rid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
    }),
  )
  .output(
    v.object({
      attributionPerConsumer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of times a consumer can be attributed this reward'),
        ),
      ),
      balanceDefinitionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the balance definition'),
        ),
      ),
      code: v.optional(v.pipe(v.string(), v.description('Unique code for the reward'))),
      codeCount: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total number of codes generated'),
        ),
      ),
      codeGeneratorId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the code generator'),
        ),
      ),
      codePoolId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the code pool'),
        ),
      ),
      config: v.optional(
        v.pipe(v.string(), v.description('Configuration settings for the reward')),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the reward was created'),
        ),
      ),
      disabledAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Disabled date of the reward'),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End date of the reward validity'),
        ),
      ),
      expirationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the reward'),
        ),
      ),
      expirationModifier: v.pipe(
        v.optional(
          v.picklist(['startOfPeriod', 'endOfPeriod', 'noModification']),
          'noModification',
        ),
        v.description(
          'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
        ),
      ),
      expirationUnit: v.optional(
        v.pipe(
          v.string(),
          v.description("Unit of time for the rewards's availability (e.g., day/week/month/year)."),
        ),
      ),
      expirationValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of days/weeks/month/year for reward expiry'),
        ),
      ),
      generator: v.optional(
        v.pipe(
          v.partial(
            v.object({
              createdAt: v.pipe(v.string(), v.description('Timestamp when the reward was created')),
              description: v.pipe(
                v.string(),
                v.description('Public facing description of the reward'),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier for the reward'),
              ),
              name: v.pipe(v.string(), v.description('Name of the reward')),
              pattern: v.pipe(v.string(), v.description('Generated pattern')),
              updatedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the reward was created'),
              ),
            }),
          ),
          v.description('object'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the reward'),
        ),
      ),
      limits: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the reward limit was created'),
                ),
                durationUnit: v.pipe(
                  v.string(),
                  v.description(
                    "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                  ),
                ),
                durationValue: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of days/weeks/month/year for reward limit'),
                ),
                limitValue: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Value of the limit'),
                ),
                rewardLimitId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the reward limit'),
                ),
                slidingSchedule: v.pipe(
                  v.boolean(),
                  v.description(
                    'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                  ),
                ),
                type: v.pipe(v.string(), v.description('Type of reward')),
                updatedAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the reward limit was created'),
                ),
              }),
            ),
          ),
          v.description('Attribution / Redeem Limits for the reward'),
        ),
      ),
      loyaltyProgramId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Id of the loyalty program to which the current reward belongs to'),
        ),
      ),
      meta: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Additional data for reward definition'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of the reward'))),
      products: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                createdAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the product was created'),
                ),
                imageRef: v.pipe(v.string(), v.description('URL of the product image')),
                productId: v.pipe(v.string(), v.description('Unique identifier for the product')),
                value: v.pipe(v.string(), v.description('string')),
              }),
            ),
          ),
          v.description('Selected products for reward definition'),
        ),
      ),
      publicDescription: v.optional(
        v.pipe(v.string(), v.description('Public description for the reward')),
      ),
      publicImage: v.optional(v.pipe(v.string(), v.description('Public Image for the reward'))),
      publicName: v.optional(v.pipe(v.string(), v.description('Public name for the reward'))),
      redeemPerConsumer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Defines the redeem limit for the consumer'),
        ),
      ),
      redeemRules: v.optional(
        v.pipe(v.array(v.string()), v.description('Rules defined to redeem a reward')),
      ),
      rewardConfigs: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribution: v.pipe(v.string(), v.description('Attribution config of the reward')),
              code: v.pipe(v.string(), v.description('Code config of the reward')),
              value: v.pipe(v.string(), v.description('Value config of the reward')),
            }),
          ),
          v.description('object'),
        ),
      ),
      rule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              condition: v.pipe(
                RuleConditionResponseSchema,
                v.description('Selected rule condition'),
              ),
              createdAt: v.pipe(v.string(), v.description('Timestamp when the rule was created')),
              description: v.pipe(v.string(), v.description('Description of the rule')),
              event: v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Name of the event')),
                    source: v.pipe(v.string(), v.description('Source of the event')),
                  }),
                ),
                v.description('Selected event in the rule'),
              ),
              isInternal: v.pipe(
                v.boolean(),
                v.description("Metric to identify if it's an internal rule or not"),
              ),
              loyaltyProgramId: v.pipe(
                v.string(),
                v.description('Loyalty Program id to which current rule is associated'),
              ),
              loyaltyVersionId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Loyalty Version id to which current rule is associated'),
              ),
              meta: v.pipe(v.any(), v.description('Additional data to define the rule')),
              name: v.pipe(v.string(), v.description('Rule name')),
              results: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      action: v.pipe(v.string(), v.description('Action for the defined rule')),
                      parameters: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.description('Name of the rule')),
                              value: v.pipe(
                                ValueResponseSchema,
                                v.description('Selected value of the parameter to define the rule'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Parameters to define the reward'),
                      ),
                      service: v.pipe(
                        v.string(),
                        v.description('Selected service to define the reward'),
                      ),
                    }),
                  ),
                ),
                v.description('Results of the rule definition'),
              ),
              ruleId: v.pipe(v.string(), v.description('Unique identifier for the rule')),
              ruleType: v.pipe(v.string(), v.description('Type of the rule')),
              updatedAt: v.pipe(v.string(), v.description('Timestamp when the rule was updated')),
            }),
          ),
          v.description('Rule to define the reward'),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start date of attribution of the reward'),
        ),
      ),
      subtractBalanceDefinitionId: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the selected balance while redeeming / attributing a reward'),
        ),
      ),
      subtractBalanceStrategy: v.optional(
        v.pipe(
          v.string(),
          v.description('Strategy of the Balance while redeeming / attributing a reward'),
        ),
      ),
      subtractBalanceValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Amount of balance to be selected while redeeming / attributing a reward'),
        ),
      ),
      subtractTotalBalance: v.optional(
        v.pipe(v.boolean(), v.description('Value to indicate to subtract full balance or not')),
      ),
      totalAttribution: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Defines the limit to which a consumer can attribute a reward'),
        ),
      ),
      totalRedeem: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Defines the limit to which a consumer can redeem a reward'),
        ),
      ),
      triggerId: v.optional(
        v.pipe(v.string(), v.description('Id of the Rule to be updated for that reward')),
      ),
      unit: v.optional(v.pipe(v.string(), v.description('Selected unit of the balance'))),
      updatedAt: v.optional(
        v.pipe(v.string(), v.description('Timestamp for when this reward was last updated.')),
      ),
      value: v.optional(
        v.pipe(
          v.number(),
          v.description('Value of metric in selected config for reward definition'),
        ),
      ),
      valueType: v.optional(
        v.pipe(v.string(), v.description('Type of config selected for reward definition')),
      ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      sortField: v.optional(v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt')),
      contactId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      metadata_key_value: v.optional(v.string()),
      rewardId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Contact id associated with the current reward'),
        ),
        contactRewards: v.pipe(
          v.array(
            v.partial(
              v.object({
                code: v.pipe(v.string(), v.description('Generated code')),
                consumedAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the reward limit was consumed'),
                ),
                createdAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the reward limit was created'),
                ),
                expirationDate: v.pipe(v.string(), v.description('Reward expiration date')),
                id: v.pipe(v.string(), v.description('Unique identifier for the contact')),
                meta: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description('Additional data for the reward'),
                ),
                rewardId: v.pipe(v.string(), v.description('Unique identifier for the reward')),
                unit: v.pipe(
                  v.string(),
                  v.description('Unit of the balance selected in the reward definition'),
                ),
                updatedAt: v.pipe(
                  v.string(),
                  v.description('Timestamp when the reward limit was updated'),
                ),
                value: v.pipe(v.number(), v.description('Value of the selected reward config')),
                validFrom: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date from which the voucher becomes valid'),
                ),
              }),
            ),
          ),
          v.description('List of all the rewards for current contact'),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of the rewards associated with the current contact'),
        ),
        loyaltyProgramId: v.pipe(v.string(), v.description('Loyalty Program Id for the contact')),
        loyaltySubscriptionId: v.pipe(
          v.string(),
          v.description('Loyalty Subscription Id for the contact'),
        ),
      }),
    ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        contactId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Contact to which the tier is assigned'),
        ),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group Id to which the tier is associated'),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the assigned tier'),
        ),
        loyaltyProgramId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Associated loyalty program Id'),
        ),
        meta: v.pipe(v.record(v.string(), v.any()), v.description('object')),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
    }),
  )
  .output(v.partial(v.object({ items: v.array(TierGroupSchema) })))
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      downgradeStrategy: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
            'real_time',
          ),
          v.description(
            'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the tier group')),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              isInternal: v.pipe(
                v.boolean(),
                v.description('Indicates whether the tier group is internal.'),
              ),
            }),
          ),
          v.description('Additional metadata for the tier group.'),
          v.metadata({ examples: [{ isInternal: true }] }),
        ),
      ),
      tierOrder: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Order of the tiers in the group in ascending order'),
        ),
      ),
      upgradeStrategy: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
            'real_time',
          ),
          v.description(
            'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          ),
        ),
      ),
      upgradeSchedule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              durationValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Duration value for the schedule.'),
              ),
              durationUnit: v.pipe(
                v.picklist(['day', 'week', 'month', 'year']),
                v.description('Duration unit for the schedule.'),
              ),
              durationModifier: v.pipe(
                v.picklist(['start_of_period', 'end_of_period']),
                v.description('Modifier for the duration.'),
              ),
              scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
            }),
          ),
          v.description(
            'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
          ),
        ),
      ),
      downgradeSchedule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              durationValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Duration value for the schedule.'),
              ),
              durationUnit: v.pipe(
                v.picklist(['day', 'week', 'month', 'year']),
                v.description('Duration unit for the schedule.'),
              ),
              durationModifier: v.pipe(
                v.picklist(['start_of_period', 'end_of_period']),
                v.description('Modifier for the duration.'),
              ),
              scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
            }),
          ),
          v.description(
            'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
          ),
        ),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      gid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      gid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      downgradeStrategy: v.pipe(
        v.optional(
          v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
          'real_time',
        ),
        v.description(
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the tier group')),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              isInternal: v.pipe(
                v.boolean(),
                v.description('Indicates whether the tier group is internal.'),
              ),
            }),
          ),
          v.description('Additional metadata for the tier group.'),
          v.metadata({ examples: [{ isInternal: true }] }),
        ),
      ),
      tierOrder: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Order of the tiers in the group in ascending order'),
        v.metadata({ examples: [[]] }),
      ),
      upgradeStrategy: v.pipe(
        v.optional(
          v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
          'real_time',
        ),
        v.description(
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
        ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      gid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.string())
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      gid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      accessConditions: v.array(
        v.partial(
          v.object({
            balanceDefinitionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Balance definition identifier for accessing the tier'),
            ),
            minimumValue: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Minimum value required to access the tier'),
            ),
          }),
        ),
      ),
      imageRef: v.optional(v.pipe(v.string(), v.description('Image of the tier'))),
      name: v.pipe(v.string(), v.description('Name of the tier to be created')),
      tierRewards: v.optional(
        v.array(
          v.partial(
            v.object({
              rewardId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Reward unique identifier'),
              ),
            }),
          ),
        ),
      ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.optional(v.optional(v.picklist(['active', 'draft']), 'draft')),
    }),
  )
  .output(v.partial(v.object({ items: v.array(TierSchema) })))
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
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      accessConditions: v.array(
        v.partial(
          v.object({
            balanceDefinitionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Balance definition identifier for accessing the tier'),
            ),
            minimumValue: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Minimum value required to access the tier'),
            ),
          }),
        ),
      ),
      imageRef: v.optional(v.pipe(v.string(), v.description('Image of the tier'))),
      name: v.pipe(v.string(), v.description('Name of the tier to be created')),
      tierRewards: v.array(
        v.partial(
          v.object({
            rewardId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Reward unique identifier'),
            ),
          }),
        ),
      ),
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
  .input(
    v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
