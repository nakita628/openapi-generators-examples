import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomEntityTypeRequestSchema,
  CreateCustomEntityTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateCustomEntityTypeRouter = t.router({
  postXAmzTargetAWSGlueCreateCustomEntityType: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomEntityTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomEntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
