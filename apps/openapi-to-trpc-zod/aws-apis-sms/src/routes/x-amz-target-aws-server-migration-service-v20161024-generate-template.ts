import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateTemplateRequestSchema, GenerateTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate: t.procedure
    .input(GenerateTemplateRequestSchema)
    .output(GenerateTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
