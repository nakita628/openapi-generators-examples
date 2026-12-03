import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MetastoreV1AddBlockRequestSchema,
  MetastoreV1AddBlockResponseSchema,
  MetastoreV1GetBlockMetadataRequestSchema,
  MetastoreV1GetBlockMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1IndexServiceRouter = t.router({
  postMetastoreV1IndexServiceAddBlock: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1AddBlockRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1AddBlockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1IndexServiceGetBlockMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1GetBlockMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1GetBlockMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
