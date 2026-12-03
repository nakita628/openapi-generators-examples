import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDisassociateResourceRequestSchema,
  BatchDisassociateResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101BatchDisassociateResourceRouter = t.router({
  postXAmzTargetAWSFMS20180101BatchDisassociateResource: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDisassociateResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDisassociateResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
