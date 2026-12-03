import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateTemplateRequestSchema, GenerateTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
