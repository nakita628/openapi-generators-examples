import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const txRouter = t.router({
  postTxSubmit: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.isPattern(/^[0-9a-fA-F]*$/),
          Schema.makeFilter((input) => [...input].length === 64, {
            expected: 'a string of 64 characters',
          }),
        ).annotate({
          jsonSchemaExamples: ['d1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
