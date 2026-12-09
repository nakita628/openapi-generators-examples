import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3AccountsIcanTransactions: t.procedure
    .input(
      v.object({
        ican: v.pipe(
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
          v.description('The ican of the account to retrieve'),
        ),
        limit: v.optional(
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
            v.description('The number of records to return. Defaults to 10 - max is 200.'),
          ),
        ),
        dateRangeFrom: v.optional(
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
            v.description('A millisecond epoch time specifying the date range start date.'),
          ),
        ),
        dateRangeTo: v.optional(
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
            v.description('A millisecond epoch time specifying the date range end date.'),
          ),
        ),
        startAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          links: v.array(
            v.partial(
              v.object({
                rel: v.pipe(
                  v.string(),
                  v.description(
                    'The relationship of this link to the current object - self, next, prev page.',
                  ),
                  v.metadata({ examples: ['self'] }),
                ),
                href: v.pipe(
                  v.string(),
                  v.description('The URL of the linked page'),
                  v.metadata({
                    examples: [
                      'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                    ],
                  }),
                ),
              }),
            ),
          ),
          content: v.array(TransactionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
