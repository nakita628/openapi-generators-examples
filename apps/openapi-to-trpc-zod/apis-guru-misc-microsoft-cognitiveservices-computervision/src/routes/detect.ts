import { initTRPC, TRPCError } from '@trpc/server'
import { DetectResultSchema, ImageUrlSchema } from '../components'

const t = initTRPC.create()

export const detectRouter = t.router({
  postDetect: t.procedure
    .input(ImageUrlSchema)
    .output(DetectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
