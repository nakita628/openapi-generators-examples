import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        entries: v.pipe(
          v.array(BatchGetAssetPropertyAggregatesEntrySchema),
          v.description(
            'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
          ),
        ),
      }),
    )
    .output(BatchGetAssetPropertyAggregatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchLatest: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        entries: v.pipe(
          v.array(BatchGetAssetPropertyValueEntrySchema),
          v.description(
            'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
          ),
        ),
      }),
    )
    .output(BatchGetAssetPropertyValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchHistory: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        entries: v.pipe(
          v.array(BatchGetAssetPropertyValueHistoryEntrySchema),
          v.description(
            'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
          ),
        ),
      }),
    )
    .output(BatchGetAssetPropertyValueHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProperties: t.procedure
    .input(
      v.object({
        entries: v.pipe(
          v.array(PutAssetPropertyValueEntrySchema),
          v.description(
            'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
          ),
        ),
      }),
    )
    .output(BatchPutAssetPropertyValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate: t.procedure
    .input(
      v.object({
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        aggregateTypes: v.pipe(v.array(AggregateTypeSchema), v.minLength(1)),
        resolution: v.pipe(v.string(), v.regex(/1m|1h|1d/), v.codePoints(2)),
        qualities: v.optional(v.pipe(v.array(QualitySchema), v.length(1))),
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        timeOrdering: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(GetAssetPropertyAggregatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesLatest: t.procedure
    .input(
      v.partial(
        v.object({
          assetId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          propertyId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          propertyAlias: v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        }),
      ),
    )
    .output(GetAssetPropertyValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesHistory: t.procedure
    .input(
      v.partial(
        v.object({
          assetId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          propertyId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          propertyAlias: v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          qualities: v.pipe(v.array(QualitySchema), v.length(1)),
          timeOrdering: v.picklist(['ASCENDING', 'DESCENDING']),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(GetAssetPropertyValueHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType:
    t.procedure
      .input(
        v.object({
          assetId: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              v.codePoints(36),
            ),
          ),
          propertyId: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              v.codePoints(36),
            ),
          ),
          propertyAlias: v.optional(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
          ),
          startTimeInSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(1),
            v.maxValue(9223372036854774),
          ),
          startTimeOffsetInNanos: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999999999)),
          ),
          endTimeInSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(1),
            v.maxValue(9223372036854774),
          ),
          endTimeOffsetInNanos: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999999999)),
          ),
          quality: v.picklist(['GOOD', 'BAD', 'UNCERTAIN']),
          intervalInSeconds: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(320000000)),
          nextToken: v.optional(
            v.pipe(
              v.string(),
              v.regex(/[A-Za-z0-9+\/=]+/),
              v.minCodePoints(1),
              v.maxCodePoints(4096),
            ),
          ),
          maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
          type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          intervalWindowInSeconds: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(320000000)),
          ),
        }),
      )
      .output(GetInterpolatedAssetPropertyValuesResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
