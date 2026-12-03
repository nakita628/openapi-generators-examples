import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeTimeSeriesResponseSchema, ListTimeSeriesResponseSchema } from '../components'

export const postTimeseriesAssociateAliasAssetIdPropertyId = os
  .route({
    method: 'POST',
    path: '/timeseries/associate/#alias&assetId&propertyId',
    description: 'Associates a time series (data stream) with an asset property.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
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
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeseriesDelete = os
  .route({
    method: 'POST',
    path: '/timeseries/delete/',
    description:
      "<p>Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property.</p> <p>To identify a time series, do one of the following:</p> <ul> <li> <p>If the time series isn't associated with an asset property, specify the <code>alias</code> of the time series.</p> </li> <li> <p>If the time series is associated with an asset property, specify one of the following: </p> <ul> <li> <p>The <code>alias</code> of the time series.</p> </li> <li> <p>The <code>assetId</code> and <code>propertyId</code> that identifies the asset property.</p> </li> </ul> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      alias: v.optional(v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1))),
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
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimeseriesDescribe = os
  .route({
    method: 'GET',
    path: '/timeseries/describe/',
    description:
      "<p>Retrieves information about a time series (data stream).</p> <p>To identify a time series, do one of the following:</p> <ul> <li> <p>If the time series isn't associated with an asset property, specify the <code>alias</code> of the time series.</p> </li> <li> <p>If the time series is associated with an asset property, specify one of the following: </p> <ul> <li> <p>The <code>alias</code> of the time series.</p> </li> <li> <p>The <code>assetId</code> and <code>propertyId</code> that identifies the asset property.</p> </li> </ul> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      alias: v.optional(v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1))),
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
    }),
  )
  .output(DescribeTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeseriesDisassociateAliasAssetIdPropertyId = os
  .route({
    method: 'POST',
    path: '/timeseries/disassociate/#alias&assetId&propertyId',
    description: 'Disassociates a time series (data stream) from an asset property.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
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
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimeseries = os
  .route({
    method: 'GET',
    path: '/timeseries/',
    description: 'Retrieves a paginated list of time series (data streams).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      assetId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      ),
      aliasPrefix: v.optional(
        v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
      ),
      timeSeriesType: v.optional(v.picklist(['ASSOCIATED', 'DISASSOCIATED'])),
    }),
  )
  .output(ListTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
