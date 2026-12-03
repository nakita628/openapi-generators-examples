import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AggregateTypeSchema,
  BatchGetAssetPropertyAggregatesEntrySchema,
  BatchGetAssetPropertyAggregatesResponseSchema,
  BatchGetAssetPropertyValueEntrySchema,
  BatchGetAssetPropertyValueHistoryEntrySchema,
  BatchGetAssetPropertyValueHistoryResponseSchema,
  BatchGetAssetPropertyValueResponseSchema,
  BatchPutAssetPropertyValueResponseSchema,
  GetAssetPropertyAggregatesResponseSchema,
  GetAssetPropertyValueHistoryResponseSchema,
  GetAssetPropertyValueResponseSchema,
  GetInterpolatedAssetPropertyValuesResponseSchema,
  PutAssetPropertyValueEntrySchema,
  QualitySchema,
} from '../components'

const t = initTRPC.create()

export const propertiesRouter = t.router({
  postPropertiesBatchAggregates: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entries: z
          .array(BatchGetAssetPropertyAggregatesEntrySchema)
          .meta({
            description:
              'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
          }),
      }),
    )
    .output(BatchGetAssetPropertyAggregatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchLatest: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        entries: z
          .array(BatchGetAssetPropertyValueEntrySchema)
          .meta({
            description:
              'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
          }),
      }),
    )
    .output(BatchGetAssetPropertyValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchHistory: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entries: z
          .array(BatchGetAssetPropertyValueHistoryEntrySchema)
          .meta({
            description:
              'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
          }),
      }),
    )
    .output(BatchGetAssetPropertyValueHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProperties: t.procedure
    .input(
      z.object({
        entries: z
          .array(PutAssetPropertyValueEntrySchema)
          .meta({
            description:
              'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
          }),
      }),
    )
    .output(BatchPutAssetPropertyValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate: t.procedure
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        aggregateTypes: z.array(AggregateTypeSchema).min(1),
        resolution: z
          .string()
          .regex(/1m|1h|1d/)
          .length(2),
        qualities: z.array(QualitySchema).length(1).exactOptional(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        timeOrdering: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(GetAssetPropertyAggregatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesLatest: t.procedure
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    )
    .output(GetAssetPropertyValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesHistory: t.procedure
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        qualities: z.array(QualitySchema).length(1).exactOptional(),
        timeOrdering: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(GetAssetPropertyValueHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType:
    t.procedure
      .input(
        z.object({
          assetId: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
            .length(36)
            .exactOptional(),
          propertyId: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
            .length(36)
            .exactOptional(),
          propertyAlias: z
            .string()
            .regex(/[^\u0000-\u001F\u007F]+/)
            .min(1)
            .max(2048)
            .exactOptional(),
          startTimeInSeconds: z.int().min(1).max(9223372036854774),
          startTimeOffsetInNanos: z.int().min(0).max(999999999).exactOptional(),
          endTimeInSeconds: z.int().min(1).max(9223372036854774),
          endTimeOffsetInNanos: z.int().min(0).max(999999999).exactOptional(),
          quality: z.enum(['GOOD', 'BAD', 'UNCERTAIN']),
          intervalInSeconds: z.int().min(1).max(320000000),
          nextToken: z
            .string()
            .regex(/[A-Za-z0-9+\/=]+/)
            .min(1)
            .max(4096)
            .exactOptional(),
          maxResults: z.int().min(1).exactOptional(),
          type: z.string().min(1).max(256),
          intervalWindowInSeconds: z.int().min(1).max(320000000).exactOptional(),
        }),
      )
      .output(GetInterpolatedAssetPropertyValuesResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
