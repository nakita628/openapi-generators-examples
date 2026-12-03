import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSchemaByDefinitionInputSchema,
  GetSchemaByDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaByDefinitionRouter = t.router({
  postXAmzTargetAWSGlueGetSchemaByDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(GetSchemaByDefinitionInputSchema))
    .output(Schema.toStandardSchemaV1(GetSchemaByDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
