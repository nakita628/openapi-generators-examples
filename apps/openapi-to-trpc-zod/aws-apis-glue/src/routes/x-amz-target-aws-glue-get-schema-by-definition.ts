import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSchemaByDefinitionInputSchema,
  GetSchemaByDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaByDefinitionRouter = t.router({
  postXAmzTargetAWSGlueGetSchemaByDefinition: t.procedure
    .input(GetSchemaByDefinitionInputSchema)
    .output(GetSchemaByDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
