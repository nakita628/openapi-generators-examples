import { os } from '@orpc/server'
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

export const postPropertiesBatchAggregates = os
  .route({
    method: 'POST',
    path: '/properties/batch/aggregates',
    description:
      'Gets aggregated values (for example, average, minimum, and maximum) for one or more asset properties. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#aggregates">Querying aggregates</a> in the <i>IoT SiteWise User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertiesBatchLatest = os
  .route({
    method: 'POST',
    path: '/properties/batch/latest',
    description:
      'Gets the current value for one or more asset properties. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#current-values">Querying current values</a> in the <i>IoT SiteWise User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertiesBatchHistory = os
  .route({
    method: 'POST',
    path: '/properties/batch/history',
    description:
      'Gets the historical values for one or more asset properties. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#historical-values">Querying historical values</a> in the <i>IoT SiteWise User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProperties = os
  .route({
    method: 'POST',
    path: '/properties',
    description:
      '<p>Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value (TQV) data point. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/ingest-api.html">Ingesting data using the API</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul> <important> <p>With respect to Unix epoch time, IoT SiteWise accepts only TQVs that have a timestamp of no more than 7 days in the past and no more than 10 minutes in the future. IoT SiteWise rejects timestamps outside of the inclusive range of [-7 days, +10 minutes] and returns a <code>TimestampOutOfRangeException</code> error.</p> <p>For each asset property, IoT SiteWise overwrites TQVs with duplicate timestamps unless the newer TQV has a different quality. For example, if you store a TQV <code>{T1, GOOD, V1}</code>, then storing <code>{T1, GOOD, V2}</code> replaces the existing TQV.</p> </important> <p>IoT SiteWise authorizes access to each <code>BatchPutAssetPropertyValue</code> entry individually. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/security_iam_service-with-iam.html#security_iam_service-with-iam-id-based-policies-batchputassetpropertyvalue-action">BatchPutAssetPropertyValue authorization</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate = os
  .route({
    method: 'GET',
    path: '/properties/aggregates#aggregateTypes&resolution&startDate&endDate',
    description:
      '<p>Gets aggregated values for an asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#aggregates">Querying aggregates</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
    successDescription: 'Success',
  })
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
      aggregateTypes: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AggregateTypeSchema).min(1),
      ),
      resolution: z
        .string()
        .regex(/1m|1h|1d/)
        .length(2),
      qualities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QualitySchema).length(1),
        )
        .exactOptional(),
      startDate: z.iso.datetime({ offset: true }),
      endDate: z.iso.datetime({ offset: true }),
      timeOrdering: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(GetAssetPropertyAggregatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertiesLatest = os
  .route({
    method: 'GET',
    path: '/properties/latest',
    description:
      '<p>Gets an asset property\'s current value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#current-values">Querying current values</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertiesHistory = os
  .route({
    method: 'GET',
    path: '/properties/history',
    description:
      '<p>Gets the history of an asset property\'s values. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#historical-values">Querying historical values</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
    successDescription: 'Success',
  })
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
      qualities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QualitySchema).length(1),
        )
        .exactOptional(),
      timeOrdering: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(GetAssetPropertyValueHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType =
  os
    .route({
      method: 'GET',
      path: '/properties/interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type',
      description:
        '<p>Get interpolated values for an asset property for a specified time interval, during a period of time. If your time series is missing data points during the specified time interval, you can use interpolation to estimate the missing data.</p> <p>For example, you can use this operation to return the interpolated temperature values for a wind turbine every 24 hours over a duration of 7 days.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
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
        startTimeInSeconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9223372036854774),
        ),
        startTimeOffsetInNanos: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(999999999),
          )
          .exactOptional(),
        endTimeInSeconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9223372036854774),
        ),
        endTimeOffsetInNanos: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(999999999),
          )
          .exactOptional(),
        quality: z.enum(['GOOD', 'BAD', 'UNCERTAIN']),
        intervalInSeconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(320000000),
        ),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        type: z.string().min(1).max(256),
        intervalWindowInSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(320000000),
          )
          .exactOptional(),
      }),
    )
    .output(GetInterpolatedAssetPropertyValuesResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
