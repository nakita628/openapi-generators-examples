import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSubnetGroupRequestSchema, DeleteSubnetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DeleteSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3DeleteSubnetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSubnetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSubnetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
