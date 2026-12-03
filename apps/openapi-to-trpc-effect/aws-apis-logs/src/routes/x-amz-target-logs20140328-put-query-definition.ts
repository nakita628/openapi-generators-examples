import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutQueryDefinitionRequestSchema, PutQueryDefinitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutQueryDefinitionRouter = t.router({
  postXAmzTargetLogs20140328PutQueryDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(PutQueryDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(PutQueryDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
