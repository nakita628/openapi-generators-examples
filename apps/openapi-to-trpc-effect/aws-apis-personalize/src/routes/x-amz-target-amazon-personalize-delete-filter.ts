import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteFilterRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteFilter: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFilterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
