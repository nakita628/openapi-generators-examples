import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSubnetGroupRequestSchema, UpdateSubnetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3UpdateSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3UpdateSubnetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSubnetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSubnetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
