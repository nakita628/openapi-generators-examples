import { initTRPC, TRPCError } from '@trpc/server'
import { StartImportRequestSchema, StartImportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImportRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImport: t.procedure
      .input(StartImportRequestSchema)
      .output(StartImportResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
