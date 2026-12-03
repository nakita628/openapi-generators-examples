import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VerifyAccountResponseSchema, VerifyTransactionCriteriaSchema } from '../components'

const t = initTRPC.create()

export const verifyAccountRouter = t.router({
  postVerifyAccountProviderAccountId: t.procedure
    .input(
      z.object({
        providerAccountId: z.string(),
        accountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        container: z
          .enum([
            'bank',
            'creditCard',
            'investment',
            'insurance',
            'loan',
            'reward',
            'realEstate',
            'otherAssets',
            'otherLiabilities',
          ])
          .exactOptional(),
        transactionCriteria: z.array(VerifyTransactionCriteriaSchema),
      }),
    )
    .output(VerifyAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
