import { initTRPC, TRPCError } from '@trpc/server'
import { DisplayRequestSchema, DisplayResponseSchema } from '../components'

const t = initTRPC.create()

export const displayRouter = t.router({
  postDisplay: t.procedure
    .input(DisplayRequestSchema)
    .output(DisplayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
