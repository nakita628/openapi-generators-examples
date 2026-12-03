import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DistributionLevelIdSchema,
  EventIdSchema,
  FeedCachingEnabledFlagSchema,
  FeedDeleteLocalFileFlagSchema,
  FeedDeltaMergeFlagSchema,
  FeedEnabledFlagSchema,
  FeedFixedEventSchema,
  FeedForceToIDSFlagSchema,
  FeedHeadersSchema,
  FeedIdSchema,
  FeedInputSourceSchema,
  FeedLookupVisibleFlagSchema,
  FeedNameSchema,
  FeedOverrideIDSFlagSchema,
  FeedProviderSchema,
  FeedRulesSchema,
  FeedSchema,
  FeedSourceFormatSchema,
  FeedUrlSchema,
  OrganisationIdSchema,
  PublishedFlagSchema,
  SharingGroupIdSchema,
  TagIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsViewFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(FeedNameSchema),
          provider: Schema.optionalKey(FeedProviderSchema),
          url: Schema.optionalKey(FeedUrlSchema),
          rules: Schema.optionalKey(FeedRulesSchema),
          enabled: Schema.optionalKey(FeedEnabledFlagSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          tag_id: Schema.optionalKey(TagIdSchema),
          source_format: Schema.optionalKey(FeedSourceFormatSchema),
          fixed_event: Schema.optionalKey(FeedFixedEventSchema),
          delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
          event_id: Schema.optionalKey(EventIdSchema),
          publish: Schema.optionalKey(PublishedFlagSchema),
          override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
          input_source: Schema.optionalKey(FeedInputSourceSchema),
          delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
          lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
          headers: Schema.optionalKey(FeedHeadersSchema),
          caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
          force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
          orgc_id: Schema.optionalKey(OrganisationIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsEditFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feedId: Schema.Union([FeedIdSchema, UUIDSchema]),
          id: Schema.optionalKey(FeedIdSchema),
          name: Schema.optionalKey(FeedNameSchema),
          provider: Schema.optionalKey(FeedProviderSchema),
          url: Schema.optionalKey(FeedUrlSchema),
          rules: Schema.optionalKey(FeedRulesSchema),
          enabled: Schema.optionalKey(FeedEnabledFlagSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          tag_id: Schema.optionalKey(TagIdSchema),
          source_format: Schema.optionalKey(FeedSourceFormatSchema),
          fixed_event: Schema.optionalKey(FeedFixedEventSchema),
          delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
          event_id: Schema.optionalKey(EventIdSchema),
          publish: Schema.optionalKey(PublishedFlagSchema),
          override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
          input_source: Schema.optionalKey(FeedInputSourceSchema),
          delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
          lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
          headers: Schema.optionalKey(FeedHeadersSchema),
          caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
          force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
          orgc_id: Schema.optionalKey(OrganisationIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Feed: Schema.optionalKey(FeedSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsEnableFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Feed enabled.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Feed enabled.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/feeds/enable/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsDisableFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Feed disabled.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Feed disabled.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/feeds/disable/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsCacheFeedsCacheFeedsScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cacheFeedsScope: Schema.Literals(['all', 'csv', 'freetext']) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Feed caching job initiated.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Feed caching job initiated.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/feeds/cacheFeed'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromFeedFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Pull queued for background execution.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromAllFeeds: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Pull queued for background execution.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
