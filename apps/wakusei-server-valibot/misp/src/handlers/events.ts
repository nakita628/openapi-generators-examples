import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const postEventsRestSearch = os
  .route({
    method: 'POST',
    path: '/events/restSearch',
    tags: ['Events'],
    summary: '[restSearch] Get a filtered and paginated list of events',
    description: '**This is the recommended endpoint for searching events.**\n',
    successDescription: 'Rest search events response',
  })
  .input(
    v.partial(
      v.object({
        page: PageSearchFilterSchema,
        limit: LimitSearchFilterSchema,
        value: AttributeValueSchema,
        type: AttributeTypeSchema,
        category: AttributeCategorySchema,
        org: v.union([OrganisationIdSchema, OrganisationNameSchema]),
        tags: TagsRestSearchFilterSchema,
        event_tags: TagsRestSearchFilterSchema,
        searchall: SearchAllRestSearchFilterSchema,
        from: DateRestSearchFilterSchema,
        to: DateRestSearchFilterSchema,
        last: LastRestSearchFilterSchema,
        eventid: EventIdSchema,
        withAttachments: WithAttachmentsRestSearchFilterSchema,
        sharinggroup: SharingGroupIDRestSearchFilterSchema,
        metadata: MetadataRestSearchFilterSchema,
        uuid: UUIDSchema,
        publish_timestamp: TimestampSchema,
        timestamp: TimestampSchema,
        published: PublishedFlagSchema,
        enforceWarninglist: EnforceWarninglistRestSearchFilterSchema,
        sgReferenceOnly: v.pipe(
          v.boolean(),
          v.description('Will only return the sharing group ID'),
        ),
        requested_attributes: RequestedAttributesRestSearchFilterSchema,
        includeContext: IncludeContextRestSearchFlagSchema,
        headerless: HeaderlessRestSearchFlagSchema,
        includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema,
        attackGalaxy: AttackGalaxyRestSearchFilterSchema,
        to_ids: ToIDSSchema,
        deleted: SoftDeletedFlagValuesToIncludeSchema,
        excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema,
        date: DateRestSearchFilterSchema,
        includeSightingdb: IncludeSightingDbRestSearchFlagSchema,
        tag: TagNameSchema,
        object_relation: ObjectRelationRestSearchFilterSchema,
        threat_level_id: ThreatLevelIdSchema,
        extending: ExtendingRestSearchFlagSchema,
        extended: ExtendedRestSearchFlagSchema,
        returnFormat: EventsRestSearchReturnFormatSchema,
      }),
    ),
  )
  .output(v.partial(v.object({ response: EventRestSearchListSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsAdd = os
  .route({
    method: 'POST',
    path: '/events/add',
    tags: ['Events'],
    summary: 'Add event',
    successDescription: 'A freshly created event',
  })
  .input(EventNoIdSchema)
  .output(EditedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsEditEventId = os
  .route({
    method: 'PUT',
    path: '/events/edit/{eventId}',
    tags: ['Events'],
    summary: 'Edit event',
    successDescription: 'A freshly updated event',
  })
  .input(
    v.object({
      eventId: v.union([EventIdSchema, UUIDSchema]),
      org_id: v.optional(OrganisationIdSchema),
      distribution: v.optional(DistributionLevelIdSchema),
      info: v.optional(EventInfoSchema),
      orgc_id: v.optional(OrganisationIdSchema),
      uuid: v.optional(UUIDSchema),
      date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1991-01-15'] }))),
      published: v.optional(PublishedFlagSchema),
      analysis: v.optional(AnalysisLevelIdSchema),
      attribute_count: v.optional(EventAttributeCountSchema),
      timestamp: v.optional(NullableTimestampSchema),
      sharing_group_id: v.optional(SharingGroupIdSchema),
      proposal_email_lock: v.optional(EventProposalEmailLockSchema),
      locked: v.optional(IsLockedSchema),
      threat_level_id: v.optional(ThreatLevelIdSchema),
      publish_timestamp: v.optional(TimestampSchema),
      sighting_timestamp: v.optional(TimestampSchema),
      disable_correlation: v.optional(DisableCorrelationFlagSchema),
      extends_uuid: v.optional(ExtendsUUIDSchema),
      event_creator_email: v.optional(v.pipe(v.string(), v.email())),
    }),
  )
  .output(EditedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsDeleteEventId = os
  .route({
    method: 'DELETE',
    path: '/events/delete/{eventId}',
    tags: ['Events'],
    summary: 'Delete event',
    successDescription: 'Delete event response',
  })
  .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.boolean(),
          v.description('`true` if the event was successfully deleted, `false` if it failed'),
        ),
        success: v.pipe(
          v.nullable(v.boolean()),
          v.description('`true` if the event was successfully deleted, `false` if it failed'),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Event deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Could not delete Event'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/events/delete/1'] })),
        errors: v.pipe(
          v.nullable(v.string()),
          v.description('Only present if an error occurred when deleting the event'),
          v.metadata({ examples: ['Event was not deleted.'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'Get a list of events',
    successDescription: 'A list of events with extended properties',
  })
  .output(ExtendedEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsIndex = os
  .route({
    method: 'POST',
    path: '/events/index',
    tags: ['Events'],
    summary: 'Search events',
    successDescription: 'A list of events with extended properties',
  })
  .input(
    v.object({
      page: v.optional(PageSearchFilterSchema),
      limit: v.optional(LimitSearchFilterSchema),
      sort: v.optional(SortSearchFieldSchema),
      direction: v.optional(DirectionSearchFieldSchema),
      minimal: v.pipe(
        v.optional(v.nullable(v.boolean()), false),
        v.description(
          'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
        ),
      ),
      attribute: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Filter events matching the given string with attributes values'),
          v.metadata({ examples: ['covert channel'] }),
        ),
      ),
      eventid: v.optional(EventIdSchema),
      datefrom: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Event creation date is greater or equal'),
          v.metadata({ examples: ['2021-03-05'] }),
        ),
      ),
      dateuntil: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Event creation date is less or equal'),
          v.metadata({ examples: ['2021-03-05'] }),
        ),
      ),
      org: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Filter events by matching the creator organisation name'),
          v.metadata({ examples: ['CIRCL'] }),
        ),
      ),
      eventinfo: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Filter events by matching the event info text'),
          v.metadata({ examples: ['Phishing campaign'] }),
        ),
      ),
      tag: v.optional(TagNameSchema),
      tags: v.optional(
        v.pipe(
          v.nullable(v.array(TagNameSchema)),
          v.description(
            'Filter events by matching *any* of the event tags of a given list of tag names',
          ),
          v.metadata({ examples: [['tlp:amber', 'cycat:scope="exploit"']] }),
        ),
      ),
      distribution: v.optional(DistributionLevelIdSchema),
      sharinggroup: v.optional(SharingGroupIdSchema),
      analysis: v.optional(AnalysisLevelIdSchema),
      threatlevel: v.optional(ThreatLevelIdSchema),
      extending: v.optional(ExtendingRestSearchFlagSchema),
      extended: v.optional(ExtendedRestSearchFlagSchema),
      email: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('Filter events by matching the event creator user email'),
          v.metadata({ examples: ['admin@admin.test'] }),
        ),
      ),
      hasproposal: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Event timestamp greater or equal'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      publish_timestamp: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Event publish timestamp greater or equal'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      searchDatefrom: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
          ),
          v.metadata({ examples: ['2020-01-20'] }),
        ),
      ),
      searchDateuntil: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
          ),
          v.metadata({ examples: ['2020-01-20'] }),
        ),
      ),
    }),
  )
  .output(ExtendedEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsViewEventId = os
  .route({
    method: 'GET',
    path: '/events/view/{eventId}',
    tags: ['Events'],
    summary: 'Get event by ID',
    successDescription: 'An event with extended properties',
  })
  .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Event: ExtendedEventSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsPublishEventId = os
  .route({
    method: 'POST',
    path: '/events/publish/{eventId}',
    tags: ['Events'],
    summary: 'Publish an event',
    successDescription: 'Publish event response',
  })
  .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Publish'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Job queued'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['https://misp.local/events/alert/1'] })),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsUnpublishEventId = os
  .route({
    method: 'POST',
    path: '/events/unpublish/{eventId}',
    tags: ['Events'],
    summary: 'Unpublish an event',
    successDescription: 'Unpublish event response',
  })
  .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Event unpublished.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/events/unpublish/1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsAddTagEventIdTagIdLocalLocal = os
  .route({
    method: 'POST',
    path: '/events/addTag/{eventId}/{tagId}/local:{local}',
    tags: ['Events'],
    summary: 'Add event tag',
    successDescription: 'Add event tag response',
  })
  .input(
    v.object({
      eventId: v.union([EventIdSchema, UUIDSchema]),
      tagId: TagIdSchema,
      local: IsLocalSchema,
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.boolean(),
          v.description('`true` if the tag was successfully added, `false` if it failed'),
        ),
        success: v.pipe(
          v.nullable(v.string()),
          v.description('Present if the tag was successfully added'),
          v.metadata({ examples: ['Tag added.'] }),
        ),
        check_publish: v.nullable(v.boolean()),
        errors: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Tag could not be added.'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsRemoveTagEventIdTagId = os
  .route({
    method: 'POST',
    path: '/events/removeTag/{eventId}/{tagId}',
    tags: ['Events'],
    summary: 'Remove event tag',
    successDescription: 'Remove event tag response',
  })
  .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.boolean(),
          v.description('`true` if the tag was successfully removed, `false` if it failed'),
        ),
        success: v.pipe(
          v.nullable(v.string()),
          v.description('Present if the tag was successfully added'),
          v.metadata({ examples: ['Tag removed.'] }),
        ),
        check_publish: v.nullable(v.boolean()),
        errors: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Tag could not be added.'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEnrichEventEventId = os
  .route({
    method: 'POST',
    path: '/events/enrichEvent/{eventId}',
    tags: ['Events'],
    summary: 'Enrich an event with the given modules',
    successDescription: 'Enrich event response',
  })
  .input(
    v.object({
      eventId: v.union([EventIdSchema, UUIDSchema]),
      reversedns: v.optional(v.boolean()),
      sigma_syntax_validator: v.optional(v.boolean()),
      ods_enrich: v.optional(v.boolean()),
      recordedfuture: v.optional(v.boolean()),
      eupi: v.optional(v.boolean()),
      docx_enrich: v.optional(v.boolean()),
      passivetotal: v.optional(v.boolean()),
      abuseipdb: v.optional(v.boolean()),
      ransomcoindb: v.optional(v.boolean()),
      domaintools: v.optional(v.boolean()),
      crowdstrike_falcon: v.optional(v.boolean()),
      google_safe_browsing: v.optional(v.boolean()),
      geoip_country: v.optional(v.boolean()),
      joesandbox_query: v.optional(v.boolean()),
      crowdsec: v.optional(v.boolean()),
      geoip_asn: v.optional(v.boolean()),
      rbl: v.optional(v.boolean()),
      yeti: v.optional(v.boolean()),
      ocr_enrich: v.optional(v.boolean()),
      onyphe: v.optional(v.boolean()),
      odt_enrich: v.optional(v.boolean()),
      socialscan: v.optional(v.boolean()),
      sophoslabs_intelix: v.optional(v.boolean()),
      mmdb_lookup: v.optional(v.boolean()),
      vmray_submit: v.optional(v.boolean()),
      trustar_enrich: v.optional(v.boolean()),
      ipinfo: v.optional(v.boolean()),
      backscatter_io: v.optional(v.boolean()),
      ipasn: v.optional(v.boolean()),
      urlscan: v.optional(v.boolean()),
      threatcrowd: v.optional(v.boolean()),
      html_to_markdown: v.optional(v.boolean()),
      yara_query: v.optional(v.boolean()),
      sigma_queries: v.optional(v.boolean()),
      xforceexchange: v.optional(v.boolean()),
      whois: v.optional(v.boolean()),
      pdf_enrich: v.optional(v.boolean()),
      threatfox: v.optional(v.boolean()),
      clamav: v.optional(v.boolean()),
      vmware_nsx: v.optional(v.boolean()),
      'sigmf-expand': v.optional(v.boolean()),
      urlhaus: v.optional(v.boolean()),
      stix2_pattern_syntax_validator: v.optional(v.boolean()),
      censys_enrich: v.optional(v.boolean()),
      variotdbs: v.optional(v.boolean()),
      joesandbox_submit: v.optional(v.boolean()),
      virustotal_public: v.optional(v.boolean()),
      macaddress_io: v.optional(v.boolean()),
      mcafee_insights_enrich: v.optional(v.boolean()),
      countrycode: v.optional(v.boolean()),
      shodan: v.optional(v.boolean()),
      dnsdb_query: v.optional(v.boolean()),
      greynoise: v.optional(v.boolean()),
      xlsx_enrich: v.optional(v.boolean()),
      lastline_submit: v.optional(v.boolean()),
      assemblyline_submit: v.optional(v.boolean()),
      hashlookup: v.optional(v.boolean()),
      apivoid: v.optional(v.boolean()),
      lastline_query: v.optional(v.boolean()),
      eql: v.optional(v.boolean()),
      cuckoo_submit: v.optional(v.boolean()),
      hyasinsight: v.optional(v.boolean()),
      assemblyline_query: v.optional(v.boolean()),
      circl_passivedns: v.optional(v.boolean()),
      securitytrails: v.optional(v.boolean()),
      hashdd: v.optional(v.boolean()),
      geoip_city: v.optional(v.boolean()),
      qrcode: v.optional(v.boolean()),
      sourcecache: v.optional(v.boolean()),
      threatminer: v.optional(v.boolean()),
      cytomic_orion: v.optional(v.boolean()),
      iprep: v.optional(v.boolean()),
      qintel_qsentry: v.optional(v.boolean()),
      wiki: v.optional(v.boolean()),
      cve: v.optional(v.boolean()),
      btc_scam_check: v.optional(v.boolean()),
      whoisfreaks: v.optional(v.boolean()),
      google_search: v.optional(v.boolean()),
      malwarebazaar: v.optional(v.boolean()),
      intel471: v.optional(v.boolean()),
      btc_steroids: v.optional(v.boolean()),
      mwdb: v.optional(v.boolean()),
      dbl_spamhaus: v.optional(v.boolean()),
      onyphe_full: v.optional(v.boolean()),
      ipqs_fraud_and_risk_scoring: v.optional(v.boolean()),
      farsight_passivedns: v.optional(v.boolean()),
      cve_advanced: v.optional(v.boolean()),
      cpe: v.optional(v.boolean()),
      'passive-ssh': v.optional(v.boolean()),
      vulners: v.optional(v.boolean()),
      yara_syntax_validator: v.optional(v.boolean()),
      jinja_template_rendering: v.optional(v.boolean()),
      virustotal: v.optional(v.boolean()),
      macvendors: v.optional(v.boolean()),
      vulndb: v.optional(v.boolean()),
      circl_passivessl: v.optional(v.boolean()),
      dns: v.optional(v.boolean()),
      otx: v.optional(v.boolean()),
      bgpranking: v.optional(v.boolean()),
      extract_url_components: v.optional(v.boolean()),
      'intelmq_eventdb.experimental': v.optional(v.boolean()),
      apiosintds: v.optional(v.boolean()),
      pptx_enrich: v.optional(v.boolean()),
      hibp: v.optional(v.boolean()),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.boolean(),
          v.description('Present and `true` if the event was successfully enriched.'),
        ),
        success: v.pipe(v.boolean(), v.description('Status message of the operation.')),
        name: v.pipe(v.string(), v.metadata({ examples: ['enrichEvent'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['enrichEvent'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/events/enrichEvent/1'] })),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: ['#1 attributes have been created during the enrichment process.'],
          }),
        ),
        id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
