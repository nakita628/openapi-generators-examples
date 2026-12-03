import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LedgerAccountBalanceSchema } from '../components'

const t = initTRPC.create()

export const ledgerAccountBalancesRouter = t.router({
  postLedgerAccountBalancesUpdateOverdraftLimit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerAccountBalances: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        subscription_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false }),
        unit_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
