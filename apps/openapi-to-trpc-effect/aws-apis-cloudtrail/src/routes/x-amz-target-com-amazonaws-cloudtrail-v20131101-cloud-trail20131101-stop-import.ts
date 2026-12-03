import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopImportRequestSchema, StopImportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImportRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImport: t.procedure
      .input(Schema.toStandardSchemaV1(StopImportRequestSchema))
      .output(Schema.toStandardSchemaV1(StopImportResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
