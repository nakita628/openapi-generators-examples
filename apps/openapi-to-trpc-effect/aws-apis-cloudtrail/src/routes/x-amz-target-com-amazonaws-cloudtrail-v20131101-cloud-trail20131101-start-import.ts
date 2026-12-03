import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartImportRequestSchema, StartImportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImportRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImport: t.procedure
      .input(Schema.toStandardSchemaV1(StartImportRequestSchema))
      .output(Schema.toStandardSchemaV1(StartImportResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
