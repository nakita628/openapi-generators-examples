import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExtendTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const ExtendTransactionRouter = t.router({
  postExtendTransaction: t.procedure
    .input(
      v.partial(
        v.object({
          TransactionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\p{L}\p{N}\p{P}]*/u),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The transaction to extend.'),
          ),
        }),
      ),
    )
    .output(ExtendTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
