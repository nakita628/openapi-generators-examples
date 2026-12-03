import { initTRPC, TRPCError } from '@trpc/server'
import { LiabilitiesGetRequestSchema, LiabilitiesGetResponseSchema } from '../components'

const t = initTRPC.create()

export const liabilitiesRouter = t.router({
  postLiabilitiesGet: t.procedure
    .input(LiabilitiesGetRequestSchema)
    .output(LiabilitiesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
