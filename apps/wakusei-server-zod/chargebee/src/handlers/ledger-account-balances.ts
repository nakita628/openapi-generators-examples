import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .object({
        subscription_id: z
          .string()
          .max(50)
          .meta({
            description:
              'A unique, immutable identifier for the [subscription](/docs/api/subscriptions/subscription-object#id) whose overdraft limit was changed. Echoes the value passed in the request.\n',
            examples: [null],
            deprecated: false,
          }),
        unit_id: z
          .string()
          .max(50)
          .meta({
            description:
              'Identifier of the [credit unit](/docs/api/credit_units) linked to the subscription. Echoes the value passed in the request.\n',
            examples: [null],
            deprecated: false,
          }),
        change_reason: z
          .string()
          .max(255)
          .meta({
            description:
              'The reason for this overdraft limit change. Echoes the value passed in the request. This field is omitted from the response when the request does not include it.\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        overdraft_balance: z
          .any()
          .meta({
            description:
              'The resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) for the subscription and credit unit, reflecting the newly applied limit.\n',
            examples: [null],
            deprecated: false,
          }),
      })
      .meta({ examples: [null] }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      subscription_id: z.preprocess(
        (val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        },
        z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false }),
      ),
      unit_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                ledger_account_balance: LedgerAccountBalanceSchema.meta({
                  description: 'Resource object representing ledger_account_balance',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
