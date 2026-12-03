import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceUntagResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceUntagResource: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
