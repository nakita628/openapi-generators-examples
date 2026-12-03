import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TextOperationResultSchema } from '../components'

const t = initTRPC.create()

export const textOperationsRouter = t.router({
  getTextOperationsOperationId: t.procedure
    .input(v.object({ operationId: v.string() }))
    .output(TextOperationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
