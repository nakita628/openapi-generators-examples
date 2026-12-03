import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteQueryDefinitionRequestSchema,
  DeleteQueryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteQueryDefinitionRouter = t.router({
  postXAmzTargetLogs20140328DeleteQueryDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteQueryDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteQueryDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
