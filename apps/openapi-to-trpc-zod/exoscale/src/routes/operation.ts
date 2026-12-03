import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const operationRouter = t.router({
  getOperationId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
