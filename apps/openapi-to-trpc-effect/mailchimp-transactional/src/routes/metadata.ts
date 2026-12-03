import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  postMetadataList: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataListRequestSchema))
    .output(Schema.toStandardSchemaV1(MetadataListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataAdd: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataAddRequestSchema))
    .output(Schema.toStandardSchemaV1(MetadataResponseDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(MetadataResponseDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataDelete: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(MetadataResponseDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
