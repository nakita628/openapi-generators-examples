import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationsRequestSchema, DeleteApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DeleteApplications: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
