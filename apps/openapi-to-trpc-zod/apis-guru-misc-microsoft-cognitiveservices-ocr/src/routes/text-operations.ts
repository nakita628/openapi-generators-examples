import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TextOperationResultSchema } from '../components'

const t = initTRPC.create()

export const textOperationsRouter = t.router({
  getTextOperationsOperationId: t.procedure
    .input(z.object({ operationId: z.string() }))
    .output(TextOperationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
