import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VerifyAccountResponseSchema, VerifyTransactionCriteriaSchema } from '../components'

const t = initTRPC.create()

export const verifyAccountRouter = t.router({
  postVerifyAccountProviderAccountId: t.procedure
    .input(
      v.object({
        providerAccountId: v.string(),
        accountId: v.optional(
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
        container: v.optional(
          v.picklist([
            'bank',
            'creditCard',
            'investment',
            'insurance',
            'loan',
            'reward',
            'realEstate',
            'otherAssets',
            'otherLiabilities',
          ]),
        ),
        transactionCriteria: v.array(VerifyTransactionCriteriaSchema),
      }),
    )
    .output(VerifyAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
