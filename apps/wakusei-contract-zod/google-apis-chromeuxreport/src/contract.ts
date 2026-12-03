import { oc } from '@orpc/contract'
import * as z from 'zod'
import { QueryHistoryResponseSchema, QueryResponseSchema } from './components'

export const contract = {
  postV1RecordsQueryHistoryRecord: oc
    .route({
      method: 'POST',
      path: '/v1/records:queryHistoryRecord',
      tags: ['records'],
      description:
        'Queries the Chrome User Experience Report for a timeseries `history record` for a given site. Returns a `history record` that contains one or more `metric timeseries` corresponding to performance data about the requested site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        formFactor: z
          .enum(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET'])
          .meta({
            description:
              "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
          })
          .exactOptional(),
        metrics: z
          .array(z.string())
          .meta({
            description:
              'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
          })
          .exactOptional(),
        origin: z
          .string()
          .meta({
            description:
              'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
          })
          .exactOptional(),
      }),
    )
    .output(QueryHistoryResponseSchema),
  postV1RecordsQueryRecord: oc
    .route({
      method: 'POST',
      path: '/v1/records:queryRecord',
      tags: ['records'],
      description:
        'Queries the Chrome User Experience for a single `record` for a given site. Returns a `record` that contains one or more `metrics` corresponding to performance data about the requested site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        effectiveConnectionType: z
          .string()
          .meta({
            description:
              'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
          })
          .exactOptional(),
        formFactor: z
          .enum(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET'])
          .meta({
            description:
              "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
          })
          .exactOptional(),
        metrics: z
          .array(z.string())
          .meta({
            description:
              'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
          })
          .exactOptional(),
        origin: z
          .string()
          .meta({
            description:
              'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
          })
          .exactOptional(),
      }),
    )
    .output(QueryResponseSchema),
}
