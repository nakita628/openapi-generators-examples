import { initTRPC, TRPCError } from '@trpc/server'
import {
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1FlushRequestSchema,
  IngesterV1FlushResponseSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  PushV1PushRequestSchema,
  PushV1PushResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ingesterV1IngesterServiceRouter = t.router({
  postIngesterV1IngesterServiceBlockMetadata: t.procedure
    .input(IngesterV1BlockMetadataRequestSchema)
    .output(IngesterV1BlockMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceFlush: t.procedure
    .input(IngesterV1FlushRequestSchema)
    .output(IngesterV1FlushResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceGetBlockStats: t.procedure
    .input(IngesterV1GetBlockStatsRequestSchema)
    .output(IngesterV1GetBlockStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceGetProfileStats: t.procedure
    .input(TypesV1GetProfileStatsRequestSchema)
    .output(TypesV1GetProfileStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceLabelNames: t.procedure
    .input(TypesV1LabelNamesRequestSchema)
    .output(TypesV1LabelNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceLabelValues: t.procedure
    .input(TypesV1LabelValuesRequestSchema)
    .output(TypesV1LabelValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceProfileTypes: t.procedure
    .input(IngesterV1ProfileTypesRequestSchema)
    .output(IngesterV1ProfileTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServicePush: t.procedure
    .input(PushV1PushRequestSchema)
    .output(PushV1PushResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngesterV1IngesterServiceSeries: t.procedure
    .input(IngesterV1SeriesRequestSchema)
    .output(IngesterV1SeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
