import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeTimeSeriesResponseSchema, ListTimeSeriesResponseSchema } from '../components'

export const postTimeseriesAssociateAliasAssetIdPropertyId = os
  .route({
    method: 'POST',
    path: '/timeseries/associate/#alias&assetId&propertyId',
    description: 'Associates a time series (data stream) with an asset property.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      alias: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1),
      assetId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      propertyId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      clientToken: z
        .string()
        .regex(/\S{36,64}/)
        .min(36)
        .max(64)
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        })
        .exactOptional(),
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
    z.object({
      alias: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1)
        .exactOptional(),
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
      clientToken: z
        .string()
        .regex(/\S{36,64}/)
        .min(36)
        .max(64)
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        })
        .exactOptional(),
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
    z.object({
      alias: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1)
        .exactOptional(),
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
    z.object({
      alias: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1),
      assetId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      propertyId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      clientToken: z
        .string()
        .regex(/\S{36,64}/)
        .min(36)
        .max(64)
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        })
        .exactOptional(),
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
    z.object({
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
      assetId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36)
        .exactOptional(),
      aliasPrefix: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1)
        .exactOptional(),
      timeSeriesType: z.enum(['ASSOCIATED', 'DISASSOCIATED']).exactOptional(),
    }),
  )
  .output(ListTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
