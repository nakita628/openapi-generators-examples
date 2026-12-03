import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LedgerAccountBalanceSchema } from '../components'

const t = initTRPC.create()

export const ledgerAccountBalancesRouter = t.router({
  postLedgerAccountBalancesUpdateOverdraftLimit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerAccountBalances: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        subscription_id: v.pipe(
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        unit_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
