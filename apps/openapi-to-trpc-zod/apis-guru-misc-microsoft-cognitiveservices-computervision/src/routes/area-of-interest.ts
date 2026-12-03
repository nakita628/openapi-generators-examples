import { initTRPC, TRPCError } from '@trpc/server'
import { AreaOfInterestResultSchema, ImageUrlSchema } from '../components'

const t = initTRPC.create()

export const areaOfInterestRouter = t.router({
  postAreaOfInterest: t.procedure
    .input(ImageUrlSchema)
    .output(AreaOfInterestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
