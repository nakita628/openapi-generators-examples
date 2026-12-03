import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
} from '../components'

const t = initTRPC.create()

export const datapointsRouter = t.router({
  getDatapoints: t.procedure
    .input(
      z.object({
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(20).exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.boolean().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatapoints: t.procedure
    .input(ApiCoreDtoDatapointsDatapointSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsAggregated: t.procedure
    .input(
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: z.enum(['tp', 'tl']).exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.boolean().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.boolean().exactOptional(),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsAggregatedList: t.procedure
    .input(
      z.object({
        type: z.enum(['tp', 'tl']),
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.boolean().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatapointsBatch: t.procedure
    .input(ApiCoreRequestsDatapointsBatchSchema)
    .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatapointsBatch: t.procedure
    .input(ApiCoreRequestsDatapointsBatchSchema)
    .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatapointsBatch: t.procedure
    .input(ApiCoreRequestsDeleteBatchSchema)
    .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsCount: t.procedure
    .input(
      z.object({
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.boolean().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiCoreDtoDatapointsDatapointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatapointsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        encodeIp: z.boolean().exactOptional(),
        fifthConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fifthConversionName: z.string().exactOptional(),
        firstConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        firstConversionName: z.string().exactOptional(),
        fourthConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fourthConversionName: z.string().exactOptional(),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        groupName: z.string().exactOptional(),
        isPublic: z.boolean().exactOptional(),
        isSecured: z.boolean().exactOptional(),
        lightTracking: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.boolean().exactOptional(),
        redirectOnly: z.boolean().exactOptional(),
        secondConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        secondConversionName: z.string().exactOptional(),
        status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
        tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
        thirdConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        thirdConversionName: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trackingCode: z.string().exactOptional(),
        type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
        typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.exactOptional(),
        typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
        writePermited: z.boolean().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatapointsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsIdAggregated: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.boolean().exactOptional(),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsIdAggregatedList: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatapointsIdFavourite: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsIdHits: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timeframe: z.enum([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: z.int32().exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatapointsIdNotes: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        Text: z.string().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
