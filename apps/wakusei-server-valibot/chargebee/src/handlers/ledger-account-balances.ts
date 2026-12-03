import { os } from '@orpc/server'
import * as v from 'valibot'
import { LedgerAccountBalanceSchema } from '../components'

export const postLedgerAccountBalancesUpdateOverdraftLimit = os
  .route({
    method: 'POST',
    path: '/ledger_account_balances/update_overdraft_limit',
    tags: ['ledger_account_balances'],
    summary: 'Update the overdraft limit',
    description:
      "Updates the [overdraft limit](/docs/api/ledger_account_balances#overdraft_balance_limit) for a subscription and credit unit.\n\nBy default, the overdraft limit for a credit unit is a single, site-wide value applied to every subscription. Use this operation to manually override that default for one `subscription_id`-`unit_id` pair --- for example, to raise the ceiling for a trusted high-value customer, or to let customers self-configure their own spending limit after credits are granted.  \n**Behavior**\n\n* Applies the new limit synchronously and returns the outcome in the same response --- there's no pending or asynchronous state.\n* Rejects the request immediately if the new limit is below what's already committed (`used_amount` + `hold_amount`) on the active overdraft balance. The limit isn't scheduled or retried later; the caller must resubmit once the balance permits it.\n* Requires that an overdraft balance already exists for the subscription and credit unit.\n* Leaves the [`provisioned_balance`](/docs/api/ledger_account_balances#provisioned_balance) and the site-level default untouched. Other subscriptions on the same credit unit continue to use the site default until they get their own override.  \n**Usage**\n\nUse this operation to raise or lower the overdraft ceiling for a specific subscription without changing the site-wide default --- for instance, extending more runway to an enterprise customer, or letting an end customer raise their own limit after receiving promotional credits.\n\nThe response echoes the `subscription_id`, `unit_id`, and `change_reason` inputs, and returns the resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) snapshot as well.\n",
  })
  .output(
    v.pipe(
      v.object({
        subscription_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'A unique, immutable identifier for the [subscription](/docs/api/subscriptions/subscription-object#id) whose overdraft limit was changed. Echoes the value passed in the request.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        unit_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'Identifier of the [credit unit](/docs/api/credit_units) linked to the subscription. Echoes the value passed in the request.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        change_reason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The reason for this overdraft limit change. Echoes the value passed in the request. This field is omitted from the response when the request does not include it.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        overdraft_balance: v.pipe(
          v.any(),
          v.description(
            'The resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) for the subscription and credit unit, reflecting the newly applied limit.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLedgerAccountBalances = os
  .route({
    method: 'GET',
    path: '/ledger_account_balances',
    tags: ['ledger_account_balances'],
    summary: 'List ledger account balances',
    description:
      'Returns a paginated list of real-time credit balance snapshots for a subscription. Each item in the list is a [ledger_account_balance](/docs/api/ledger_account_balances) object, identified by a unique combination of `subscription_id, unit_id, unit_type`.\n',
  })
  .input(
    v.object({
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      subscription_id: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
          const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
            (acc, [key, value]) => {
              const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
              return name === undefined ? acc : { ...acc, [name]: value }
            },
            {},
          )
          return Object.keys(out).length > 0 ? out : input
        }),
        v.partial(
          v.object({
            is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null], deprecated: false }),
      ),
      unit_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                ledger_account_balance: v.pipe(
                  LedgerAccountBalanceSchema,
                  v.description('Resource object representing ledger_account_balance'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
