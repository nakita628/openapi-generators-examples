import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AnalysisLevelIdSchema,
  AttackGalaxyRestSearchFilterSchema,
  AttributeCategorySchema,
  AttributeTypeSchema,
  AttributeValueSchema,
  DateRestSearchFilterSchema,
  DirectionSearchFieldSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EditedEventSchema,
  EnforceWarninglistRestSearchFilterSchema,
  EventAttributeCountSchema,
  EventIdSchema,
  EventInfoSchema,
  EventNoIdSchema,
  EventProposalEmailLockSchema,
  EventRestSearchListSchema,
  EventsRestSearchReturnFormatSchema,
  ExcludeLocalTagsRestSearchFilterSchema,
  ExtendedEventListSchema,
  ExtendedEventSchema,
  ExtendedRestSearchFlagSchema,
  ExtendingRestSearchFlagSchema,
  ExtendsUUIDSchema,
  HeaderlessRestSearchFlagSchema,
  IncludeContextRestSearchFlagSchema,
  IncludeSightingDbRestSearchFlagSchema,
  IncludeWarninglistHitsRestSearchFlagSchema,
  IsLocalSchema,
  IsLockedSchema,
  LastRestSearchFilterSchema,
  LimitSearchFilterSchema,
  MetadataRestSearchFilterSchema,
  NullableTimestampSchema,
  ObjectRelationRestSearchFilterSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  PageSearchFilterSchema,
  PublishedFlagSchema,
  RequestedAttributesRestSearchFilterSchema,
  SearchAllRestSearchFilterSchema,
  SharingGroupIDRestSearchFilterSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagValuesToIncludeSchema,
  SortSearchFieldSchema,
  TagIdSchema,
  TagNameSchema,
  TagsRestSearchFilterSchema,
  ThreatLevelIdSchema,
  TimestampSchema,
  ToIDSSchema,
  UUIDSchema,
  WithAttachmentsRestSearchFilterSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  postEventsRestSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          value: Schema.optionalKey(AttributeValueSchema),
          type: Schema.optionalKey(AttributeTypeSchema),
          category: Schema.optionalKey(AttributeCategorySchema),
          org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
          tags: Schema.optionalKey(TagsRestSearchFilterSchema),
          event_tags: Schema.optionalKey(TagsRestSearchFilterSchema),
          searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
          from: Schema.optionalKey(DateRestSearchFilterSchema),
          to: Schema.optionalKey(DateRestSearchFilterSchema),
          last: Schema.optionalKey(LastRestSearchFilterSchema),
          eventid: Schema.optionalKey(EventIdSchema),
          withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
          sharinggroup: Schema.optionalKey(SharingGroupIDRestSearchFilterSchema),
          metadata: Schema.optionalKey(MetadataRestSearchFilterSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          publish_timestamp: Schema.optionalKey(TimestampSchema),
          timestamp: Schema.optionalKey(TimestampSchema),
          published: Schema.optionalKey(PublishedFlagSchema),
          enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
          sgReferenceOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Will only return the sharing group ID' }),
          ),
          requested_attributes: Schema.optionalKey(RequestedAttributesRestSearchFilterSchema),
          includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
          headerless: Schema.optionalKey(HeaderlessRestSearchFlagSchema),
          includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
          attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
          to_ids: Schema.optionalKey(ToIDSSchema),
          deleted: Schema.optionalKey(SoftDeletedFlagValuesToIncludeSchema),
          excludeLocalTags: Schema.optionalKey(ExcludeLocalTagsRestSearchFilterSchema),
          date: Schema.optionalKey(DateRestSearchFilterSchema),
          includeSightingdb: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
          tag: Schema.optionalKey(TagNameSchema),
          object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
          threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
          extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
          extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
          returnFormat: Schema.optionalKey(EventsRestSearchReturnFormatSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(EventRestSearchListSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(EventNoIdSchema))
    .output(Schema.toStandardSchemaV1(EditedEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEditEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          org_id: Schema.optionalKey(OrganisationIdSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          info: Schema.optionalKey(EventInfoSchema),
          orgc_id: Schema.optionalKey(OrganisationIdSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1991-01-15'] })),
          published: Schema.optionalKey(PublishedFlagSchema),
          analysis: Schema.optionalKey(AnalysisLevelIdSchema),
          attribute_count: Schema.optionalKey(EventAttributeCountSchema),
          timestamp: Schema.optionalKey(NullableTimestampSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          proposal_email_lock: Schema.optionalKey(EventProposalEmailLockSchema),
          locked: Schema.optionalKey(IsLockedSchema),
          threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
          publish_timestamp: Schema.optionalKey(TimestampSchema),
          sighting_timestamp: Schema.optionalKey(TimestampSchema),
          disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
          extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
          event_creator_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditedEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsDeleteEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Could not delete Event'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/events/delete/1'] }),
          ),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Only present if an error occurred when deleting the event',
              jsonSchemaExamples: ['Event was not deleted.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvents: t.procedure.output(Schema.toStandardSchemaV1(ExtendedEventListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          sort: Schema.optionalKey(SortSearchFieldSchema),
          direction: Schema.optionalKey(DirectionSearchFieldSchema),
          minimal: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
            }),
          attribute: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter events matching the given string with attributes values',
              jsonSchemaExamples: ['covert channel'],
            }),
          ),
          eventid: Schema.optionalKey(EventIdSchema),
          datefrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'Event creation date is greater or equal',
              jsonSchemaExamples: ['2021-03-05'],
            }),
          ),
          dateuntil: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'Event creation date is less or equal',
              jsonSchemaExamples: ['2021-03-05'],
            }),
          ),
          org: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter events by matching the creator organisation name',
              jsonSchemaExamples: ['CIRCL'],
            }),
          ),
          eventinfo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter events by matching the event info text',
              jsonSchemaExamples: ['Phishing campaign'],
            }),
          ),
          tag: Schema.optionalKey(TagNameSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(TagNameSchema)).annotate({
              description:
                'Filter events by matching *any* of the event tags of a given list of tag names',
              jsonSchemaExamples: [['tlp:amber', 'cycat:scope="exploit"']],
            }),
          ),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharinggroup: Schema.optionalKey(SharingGroupIdSchema),
          analysis: Schema.optionalKey(AnalysisLevelIdSchema),
          threatlevel: Schema.optionalKey(ThreatLevelIdSchema),
          extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
          extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description: 'Filter events by matching the event creator user email',
              jsonSchemaExamples: ['admin@admin.test'],
            }),
          ),
          hasproposal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
              jsonSchemaExamples: ['1'],
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Event timestamp greater or equal',
              jsonSchemaExamples: ['1'],
            }),
          ),
          publish_timestamp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Event publish timestamp greater or equal',
              jsonSchemaExamples: ['1'],
            }),
          ),
          searchDatefrom: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
              jsonSchemaExamples: ['2020-01-20'],
            }),
          ),
          searchDateuntil: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
              jsonSchemaExamples: ['2020-01-20'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedEventListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsViewEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ Event: Schema.optionalKey(ExtendedEventSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsPublishEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Publish'] })),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Job queued'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://misp.local/events/alert/1'] }),
          ),
          id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsUnpublishEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event unpublished.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event unpublished.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/events/unpublish/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsAddTagEventIdTagIdLocalLocal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          tagId: TagIdSchema,
          local: IsLocalSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the tag was successfully added, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Present if the tag was successfully added',
              jsonSchemaExamples: ['Tag added.'],
            }),
          ),
          check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Tag could not be added.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsRemoveTagEventIdTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the tag was successfully removed, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Present if the tag was successfully added',
              jsonSchemaExamples: ['Tag removed.'],
            }),
          ),
          check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Tag could not be added.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEnrichEventEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          reversedns: Schema.optionalKey(Schema.Boolean),
          sigma_syntax_validator: Schema.optionalKey(Schema.Boolean),
          ods_enrich: Schema.optionalKey(Schema.Boolean),
          recordedfuture: Schema.optionalKey(Schema.Boolean),
          eupi: Schema.optionalKey(Schema.Boolean),
          docx_enrich: Schema.optionalKey(Schema.Boolean),
          passivetotal: Schema.optionalKey(Schema.Boolean),
          abuseipdb: Schema.optionalKey(Schema.Boolean),
          ransomcoindb: Schema.optionalKey(Schema.Boolean),
          domaintools: Schema.optionalKey(Schema.Boolean),
          crowdstrike_falcon: Schema.optionalKey(Schema.Boolean),
          google_safe_browsing: Schema.optionalKey(Schema.Boolean),
          geoip_country: Schema.optionalKey(Schema.Boolean),
          joesandbox_query: Schema.optionalKey(Schema.Boolean),
          crowdsec: Schema.optionalKey(Schema.Boolean),
          geoip_asn: Schema.optionalKey(Schema.Boolean),
          rbl: Schema.optionalKey(Schema.Boolean),
          yeti: Schema.optionalKey(Schema.Boolean),
          ocr_enrich: Schema.optionalKey(Schema.Boolean),
          onyphe: Schema.optionalKey(Schema.Boolean),
          odt_enrich: Schema.optionalKey(Schema.Boolean),
          socialscan: Schema.optionalKey(Schema.Boolean),
          sophoslabs_intelix: Schema.optionalKey(Schema.Boolean),
          mmdb_lookup: Schema.optionalKey(Schema.Boolean),
          vmray_submit: Schema.optionalKey(Schema.Boolean),
          trustar_enrich: Schema.optionalKey(Schema.Boolean),
          ipinfo: Schema.optionalKey(Schema.Boolean),
          backscatter_io: Schema.optionalKey(Schema.Boolean),
          ipasn: Schema.optionalKey(Schema.Boolean),
          urlscan: Schema.optionalKey(Schema.Boolean),
          threatcrowd: Schema.optionalKey(Schema.Boolean),
          html_to_markdown: Schema.optionalKey(Schema.Boolean),
          yara_query: Schema.optionalKey(Schema.Boolean),
          sigma_queries: Schema.optionalKey(Schema.Boolean),
          xforceexchange: Schema.optionalKey(Schema.Boolean),
          whois: Schema.optionalKey(Schema.Boolean),
          pdf_enrich: Schema.optionalKey(Schema.Boolean),
          threatfox: Schema.optionalKey(Schema.Boolean),
          clamav: Schema.optionalKey(Schema.Boolean),
          vmware_nsx: Schema.optionalKey(Schema.Boolean),
          'sigmf-expand': Schema.optionalKey(Schema.Boolean),
          urlhaus: Schema.optionalKey(Schema.Boolean),
          stix2_pattern_syntax_validator: Schema.optionalKey(Schema.Boolean),
          censys_enrich: Schema.optionalKey(Schema.Boolean),
          variotdbs: Schema.optionalKey(Schema.Boolean),
          joesandbox_submit: Schema.optionalKey(Schema.Boolean),
          virustotal_public: Schema.optionalKey(Schema.Boolean),
          macaddress_io: Schema.optionalKey(Schema.Boolean),
          mcafee_insights_enrich: Schema.optionalKey(Schema.Boolean),
          countrycode: Schema.optionalKey(Schema.Boolean),
          shodan: Schema.optionalKey(Schema.Boolean),
          dnsdb_query: Schema.optionalKey(Schema.Boolean),
          greynoise: Schema.optionalKey(Schema.Boolean),
          xlsx_enrich: Schema.optionalKey(Schema.Boolean),
          lastline_submit: Schema.optionalKey(Schema.Boolean),
          assemblyline_submit: Schema.optionalKey(Schema.Boolean),
          hashlookup: Schema.optionalKey(Schema.Boolean),
          apivoid: Schema.optionalKey(Schema.Boolean),
          lastline_query: Schema.optionalKey(Schema.Boolean),
          eql: Schema.optionalKey(Schema.Boolean),
          cuckoo_submit: Schema.optionalKey(Schema.Boolean),
          hyasinsight: Schema.optionalKey(Schema.Boolean),
          assemblyline_query: Schema.optionalKey(Schema.Boolean),
          circl_passivedns: Schema.optionalKey(Schema.Boolean),
          securitytrails: Schema.optionalKey(Schema.Boolean),
          hashdd: Schema.optionalKey(Schema.Boolean),
          geoip_city: Schema.optionalKey(Schema.Boolean),
          qrcode: Schema.optionalKey(Schema.Boolean),
          sourcecache: Schema.optionalKey(Schema.Boolean),
          threatminer: Schema.optionalKey(Schema.Boolean),
          cytomic_orion: Schema.optionalKey(Schema.Boolean),
          iprep: Schema.optionalKey(Schema.Boolean),
          qintel_qsentry: Schema.optionalKey(Schema.Boolean),
          wiki: Schema.optionalKey(Schema.Boolean),
          cve: Schema.optionalKey(Schema.Boolean),
          btc_scam_check: Schema.optionalKey(Schema.Boolean),
          whoisfreaks: Schema.optionalKey(Schema.Boolean),
          google_search: Schema.optionalKey(Schema.Boolean),
          malwarebazaar: Schema.optionalKey(Schema.Boolean),
          intel471: Schema.optionalKey(Schema.Boolean),
          btc_steroids: Schema.optionalKey(Schema.Boolean),
          mwdb: Schema.optionalKey(Schema.Boolean),
          dbl_spamhaus: Schema.optionalKey(Schema.Boolean),
          onyphe_full: Schema.optionalKey(Schema.Boolean),
          ipqs_fraud_and_risk_scoring: Schema.optionalKey(Schema.Boolean),
          farsight_passivedns: Schema.optionalKey(Schema.Boolean),
          cve_advanced: Schema.optionalKey(Schema.Boolean),
          cpe: Schema.optionalKey(Schema.Boolean),
          'passive-ssh': Schema.optionalKey(Schema.Boolean),
          vulners: Schema.optionalKey(Schema.Boolean),
          yara_syntax_validator: Schema.optionalKey(Schema.Boolean),
          jinja_template_rendering: Schema.optionalKey(Schema.Boolean),
          virustotal: Schema.optionalKey(Schema.Boolean),
          macvendors: Schema.optionalKey(Schema.Boolean),
          vulndb: Schema.optionalKey(Schema.Boolean),
          circl_passivessl: Schema.optionalKey(Schema.Boolean),
          dns: Schema.optionalKey(Schema.Boolean),
          otx: Schema.optionalKey(Schema.Boolean),
          bgpranking: Schema.optionalKey(Schema.Boolean),
          extract_url_components: Schema.optionalKey(Schema.Boolean),
          'intelmq_eventdb.experimental': Schema.optionalKey(Schema.Boolean),
          apiosintds: Schema.optionalKey(Schema.Boolean),
          pptx_enrich: Schema.optionalKey(Schema.Boolean),
          hibp: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Present and `true` if the event was successfully enriched.',
            }),
          ),
          success: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Status message of the operation.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['enrichEvent'] })),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['enrichEvent'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/events/enrichEvent/1'] }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '#1 attributes have been created during the enrichment process.',
              ],
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
