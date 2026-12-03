import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCustomEntityTypeRequestSchema,
  DeleteCustomEntityTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteCustomEntityTypeRouter = t.router({
  postXAmzTargetAWSGlueDeleteCustomEntityType: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCustomEntityTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCustomEntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
