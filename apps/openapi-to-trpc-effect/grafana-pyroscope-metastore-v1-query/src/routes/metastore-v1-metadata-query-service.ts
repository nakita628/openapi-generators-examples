import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataLabelsResponseSchema,
  MetastoreV1QueryMetadataRequestSchema,
  MetastoreV1QueryMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1MetadataQueryServiceRouter = t.router({
  postMetastoreV1MetadataQueryServiceQueryMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1QueryMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1QueryMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1MetadataQueryServiceQueryMetadataLabels: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1QueryMetadataLabelsRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1QueryMetadataLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
