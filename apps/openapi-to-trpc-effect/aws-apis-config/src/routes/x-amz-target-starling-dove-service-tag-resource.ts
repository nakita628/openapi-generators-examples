import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceTagResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceTagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
