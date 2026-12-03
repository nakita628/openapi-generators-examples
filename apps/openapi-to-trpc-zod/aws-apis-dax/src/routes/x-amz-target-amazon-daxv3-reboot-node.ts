import { initTRPC, TRPCError } from '@trpc/server'
import { RebootNodeRequestSchema, RebootNodeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3RebootNodeRouter = t.router({
  postXAmzTargetAmazonDAXV3RebootNode: t.procedure
    .input(RebootNodeRequestSchema)
    .output(RebootNodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
