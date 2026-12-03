import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableAllFeaturesRequestSchema, EnableAllFeaturesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128EnableAllFeaturesRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128EnableAllFeatures: t.procedure
    .input(Schema.toStandardSchemaV1(EnableAllFeaturesRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableAllFeaturesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
