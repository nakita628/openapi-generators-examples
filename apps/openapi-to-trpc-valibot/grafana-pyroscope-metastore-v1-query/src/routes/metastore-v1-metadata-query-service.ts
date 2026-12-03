import { initTRPC, TRPCError } from '@trpc/server'
import {
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataLabelsResponseSchema,
  MetastoreV1QueryMetadataRequestSchema,
  MetastoreV1QueryMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1MetadataQueryServiceRouter = t.router({
  postMetastoreV1MetadataQueryServiceQueryMetadata: t.procedure
    .input(MetastoreV1QueryMetadataRequestSchema)
    .output(MetastoreV1QueryMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1MetadataQueryServiceQueryMetadataLabels: t.procedure
    .input(MetastoreV1QueryMetadataLabelsRequestSchema)
    .output(MetastoreV1QueryMetadataLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
