import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSubnetGroupRequestSchema, CreateSubnetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3CreateSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3CreateSubnetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSubnetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSubnetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
