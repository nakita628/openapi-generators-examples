import { initTRPC, TRPCError } from '@trpc/server'
import { CaptureRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const captureRouter = t.router({
  postCapture: t.procedure
    .input(CaptureRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
