import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QueryHistoryResponseSchema, QueryResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1RecordsQueryHistoryRecord: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          formFactor: v.pipe(
            v.picklist(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']),
            v.description(
              "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
            ),
          ),
          metrics: v.pipe(
            v.array(v.string()),
            v.description(
              'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
            ),
          ),
          origin: v.pipe(
            v.string(),
            v.description(
              'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
            ),
          ),
        }),
      ),
    )
    .output(QueryHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RecordsQueryRecord: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          effectiveConnectionType: v.pipe(
            v.string(),
            v.description(
              'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
            ),
          ),
          formFactor: v.pipe(
            v.picklist(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']),
            v.description(
              "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
            ),
          ),
          metrics: v.pipe(
            v.array(v.string()),
            v.description(
              'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
            ),
          ),
          origin: v.pipe(
            v.string(),
            v.description(
              'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
            ),
          ),
        }),
      ),
    )
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
