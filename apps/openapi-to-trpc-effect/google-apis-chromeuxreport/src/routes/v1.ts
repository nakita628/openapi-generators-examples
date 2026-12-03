import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryHistoryResponseSchema, QueryResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1RecordsQueryHistoryRecord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          formFactor: Schema.optionalKey(
            Schema.Literals(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']).annotate({
              description:
                "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
            }),
          ),
          origin: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryHistoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RecordsQueryRecord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          effectiveConnectionType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
            }),
          ),
          formFactor: Schema.optionalKey(
            Schema.Literals(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']).annotate({
              description:
                "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
            }),
          ),
          origin: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
