import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3AccountsIcanTransactions: t.procedure
    .input(
      z.object({
        ican: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
          .exactOptional(),
        dateRangeFrom: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'A millisecond epoch time specifying the date range start date.' })
          .exactOptional(),
        dateRangeTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'A millisecond epoch time specifying the date range end date.' })
          .exactOptional(),
        startAfter: z
          .string()
          .meta({
            description:
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        links: z
          .array(
            z.object({
              rel: z
                .string()
                .meta({
                  description:
                    'The relationship of this link to the current object - self, next, prev page.',
                  examples: ['self'],
                })
                .exactOptional(),
              href: z
                .string()
                .meta({
                  description: 'The URL of the linked page',
                  examples: [
                    'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                  ],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        content: z.array(TransactionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
