import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteParameterGroupRequestSchema,
  DeleteParameterGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DeleteParameterGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3DeleteParameterGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteParameterGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteParameterGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
