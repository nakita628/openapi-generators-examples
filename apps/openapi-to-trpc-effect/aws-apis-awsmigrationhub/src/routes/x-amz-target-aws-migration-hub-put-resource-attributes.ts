import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutResourceAttributesRequestSchema,
  PutResourceAttributesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubPutResourceAttributesRouter = t.router({
  postXAmzTargetAWSMigrationHubPutResourceAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourceAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResourceAttributesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
