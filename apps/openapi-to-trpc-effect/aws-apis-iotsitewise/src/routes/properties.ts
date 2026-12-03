import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          entries: Schema.Array(BatchGetAssetPropertyAggregatesEntrySchema).annotate({
            description:
              'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetAssetPropertyAggregatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          entries: Schema.Array(BatchGetAssetPropertyValueEntrySchema).annotate({
            description:
              'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetAssetPropertyValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          entries: Schema.Array(BatchGetAssetPropertyValueHistoryEntrySchema).annotate({
            description:
              'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetAssetPropertyValueHistoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(PutAssetPropertyValueEntrySchema).annotate({
            description:
              'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPutAssetPropertyValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ),
          ),
          propertyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ),
          ),
          propertyAlias: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          aggregateTypes: Schema.Array(AggregateTypeSchema).check(Schema.isMinLength(1)),
          resolution: Schema.String.check(
            Schema.isPattern(/1m|1h|1d/),
            Schema.makeFilter((input) => [...input].length === 2, {
              expected: 'a string of 2 characters',
            }),
          ),
          qualities: Schema.optionalKey(
            Schema.Array(QualitySchema).check(Schema.isBetweenLength(1, 1)),
          ),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          timeOrdering: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/=]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAssetPropertyAggregatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ),
          ),
          propertyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ),
          ),
          propertyAlias: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAssetPropertyValueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ),
          ),
          propertyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ),
          ),
          propertyAlias: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          qualities: Schema.optionalKey(
            Schema.Array(QualitySchema).check(Schema.isBetweenLength(1, 1)),
          ),
          timeOrdering: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/=]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAssetPropertyValueHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            assetId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
                Schema.makeFilter((input) => [...input].length === 36, {
                  expected: 'a string of 36 characters',
                }),
              ),
            ),
            propertyId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
                Schema.makeFilter((input) => [...input].length === 36, {
                  expected: 'a string of 36 characters',
                }),
              ),
            ),
            propertyAlias: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ),
            ),
            startTimeInSeconds: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(9223372036854774),
            ),
            startTimeOffsetInNanos: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(999999999),
              ),
            ),
            endTimeInSeconds: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(9223372036854774),
            ),
            endTimeOffsetInNanos: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(999999999),
              ),
            ),
            quality: Schema.Literals(['GOOD', 'BAD', 'UNCERTAIN']),
            intervalInSeconds: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(320000000),
            ),
            nextToken: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/[A-Za-z0-9+\/=]+/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
            maxResults: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
            intervalWindowInSeconds: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(320000000),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetInterpolatedAssetPropertyValuesResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
