import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateParameterGroupRequestSchema,
  CreateParameterGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3CreateParameterGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3CreateParameterGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateParameterGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateParameterGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
