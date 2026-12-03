import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateParameterGroupRequestSchema,
  UpdateParameterGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3UpdateParameterGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3UpdateParameterGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateParameterGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateParameterGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
