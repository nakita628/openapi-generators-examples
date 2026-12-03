import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchAssociateResourceRequestSchema,
  BatchAssociateResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101BatchAssociateResourceRouter = t.router({
  postXAmzTargetAWSFMS20180101BatchAssociateResource: t.procedure
    .input(Schema.toStandardSchemaV1(BatchAssociateResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchAssociateResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
