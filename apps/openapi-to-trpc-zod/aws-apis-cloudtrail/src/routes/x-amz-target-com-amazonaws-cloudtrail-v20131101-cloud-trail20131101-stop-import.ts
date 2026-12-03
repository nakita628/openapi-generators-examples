import { initTRPC, TRPCError } from '@trpc/server'
import { StopImportRequestSchema, StopImportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImportRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImport: t.procedure
      .input(StopImportRequestSchema)
      .output(StopImportResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
