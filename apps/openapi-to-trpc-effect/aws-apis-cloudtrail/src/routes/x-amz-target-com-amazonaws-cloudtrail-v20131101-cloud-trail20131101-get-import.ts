import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetImportRequestSchema, GetImportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImportRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImport: t.procedure
    .input(Schema.toStandardSchemaV1(GetImportRequestSchema))
    .output(Schema.toStandardSchemaV1(GetImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
