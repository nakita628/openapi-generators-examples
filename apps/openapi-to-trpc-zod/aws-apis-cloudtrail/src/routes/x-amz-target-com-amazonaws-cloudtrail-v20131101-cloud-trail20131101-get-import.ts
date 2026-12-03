import { initTRPC, TRPCError } from '@trpc/server'
import { GetImportRequestSchema, GetImportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImportRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImport: t.procedure
    .input(GetImportRequestSchema)
    .output(GetImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
