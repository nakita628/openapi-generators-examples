import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CallbackListResponseSchema } from '../components'

const t = initTRPC.create()

export const callbacksRouter = t.router({
  getCallbacks: t.procedure
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
        status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
      }),
    )
    .output(CallbackListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
