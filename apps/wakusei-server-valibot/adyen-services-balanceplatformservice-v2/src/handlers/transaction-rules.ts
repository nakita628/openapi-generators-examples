import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TransactionRuleEntityKeySchema,
  TransactionRuleInfoSchema,
  TransactionRuleIntervalSchema,
  TransactionRuleResponseSchema,
  TransactionRuleRestrictionsSchema,
  TransactionRuleSchema,
} from '../components'

export const postTransactionRules = os
  .route({
    method: 'POST',
    path: '/transactionRules',
    tags: ['Transaction rules'],
    summary: 'Create a transaction rule',
    description:
      'Creates a [transaction rule](https://docs.adyen.com/issuing/transaction-rules). When your user makes a transaction with their Adyen-issued card, the transaction is allowed or declined based on the conditions and outcome defined in the transaction rule. You can apply the transaction rule to several cards, such as all the cards in your platform, or to a specific card. For use cases, see [examples](https://docs.adyen.com/issuing/transaction-rules/examples).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(TransactionRuleInfoSchema)
  .output(TransactionRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionRulesTransactionRuleId = os
  .route({
    method: 'GET',
    path: '/transactionRules/{transactionRuleId}',
    tags: ['Transaction rules'],
    summary: 'Get a transaction rule',
    description: 'Returns the details of a transaction rule.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ transactionRuleId: v.string() }))
  .output(TransactionRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionRulesTransactionRuleId = os
  .route({
    method: 'DELETE',
    path: '/transactionRules/{transactionRuleId}',
    tags: ['Transaction rules'],
    summary: 'Delete a transaction rule',
    description: 'Deletes a transaction rule.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ transactionRuleId: v.string() }))
  .output(TransactionRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransactionRulesTransactionRuleId = os
  .route({
    method: 'PATCH',
    path: '/transactionRules/{transactionRuleId}',
    tags: ['Transaction rules'],
    summary: 'Update a transaction rule',
    description:
      'Updates a transaction rule. \n\n* To update only the status of a transaction rule, send only the `status` parameter. All other parameters not provided in the request are left unchanged.\n\n* When updating any other parameter, you need to send all existing resource parameters. If you omit a parameter in the request, that parameter is removed from the resource.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      transactionRuleId: v.string(),
      aggregationLevel: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
          ),
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(300)),
        v.description('Your description for the transaction rule.'),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
          ),
        ),
      ),
      entityKey: TransactionRuleEntityKeySchema,
      interval: TransactionRuleIntervalSchema,
      outcomeType: v.optional(
        v.pipe(
          v.picklist(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock']),
          v.description(
            'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
          ),
        ),
      ),
      overridesRule: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
          ),
        ),
      ),
      purpose: v.optional(
        v.pipe(
          v.picklist(['compliance', 'fraud', 'internalPolicy', 'policy', 'system']),
          v.description(
            "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
          ),
        ),
      ),
      reference: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(150)),
        v.description('Your reference for the transaction rule.'),
      ),
      requestType: v.optional(
        v.pipe(
          v.picklist(['authentication', 'authorization', 'bankTransfer', 'tokenization']),
          v.description(
            'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
          ),
        ),
      ),
      ruleRestrictions: TransactionRuleRestrictionsSchema,
      score: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
          ),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity']),
        v.description(
          'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
        ),
      ),
    }),
  )
  .output(TransactionRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
