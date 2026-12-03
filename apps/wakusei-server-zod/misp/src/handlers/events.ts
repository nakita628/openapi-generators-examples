import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: PageSearchFilterSchema.exactOptional(),
      limit: LimitSearchFilterSchema.exactOptional(),
      value: AttributeValueSchema.exactOptional(),
      type: AttributeTypeSchema.exactOptional(),
      category: AttributeCategorySchema.exactOptional(),
      org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
      tags: TagsRestSearchFilterSchema.exactOptional(),
      event_tags: TagsRestSearchFilterSchema.exactOptional(),
      searchall: SearchAllRestSearchFilterSchema.exactOptional(),
      from: DateRestSearchFilterSchema.exactOptional(),
      to: DateRestSearchFilterSchema.exactOptional(),
      last: LastRestSearchFilterSchema.exactOptional(),
      eventid: EventIdSchema.exactOptional(),
      withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
      sharinggroup: SharingGroupIDRestSearchFilterSchema.exactOptional(),
      metadata: MetadataRestSearchFilterSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
      publish_timestamp: TimestampSchema.exactOptional(),
      timestamp: TimestampSchema.exactOptional(),
      published: PublishedFlagSchema.exactOptional(),
      enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
      sgReferenceOnly: z
        .boolean()
        .meta({ description: 'Will only return the sharing group ID' })
        .exactOptional(),
      requested_attributes: RequestedAttributesRestSearchFilterSchema.exactOptional(),
      includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
      headerless: HeaderlessRestSearchFlagSchema.exactOptional(),
      includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
      attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
      to_ids: ToIDSSchema.exactOptional(),
      deleted: SoftDeletedFlagValuesToIncludeSchema.exactOptional(),
      excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema.exactOptional(),
      date: DateRestSearchFilterSchema.exactOptional(),
      includeSightingdb: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
      tag: TagNameSchema.exactOptional(),
      object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
      threat_level_id: ThreatLevelIdSchema.exactOptional(),
      extending: ExtendingRestSearchFlagSchema.exactOptional(),
      extended: ExtendedRestSearchFlagSchema.exactOptional(),
      returnFormat: EventsRestSearchReturnFormatSchema.exactOptional(),
    }),
  )
  .output(z.object({ response: EventRestSearchListSchema.exactOptional() }))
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
    z.object({
      eventId: z.union([EventIdSchema, UUIDSchema]),
      org_id: OrganisationIdSchema.exactOptional(),
      distribution: DistributionLevelIdSchema.exactOptional(),
      info: EventInfoSchema.exactOptional(),
      orgc_id: OrganisationIdSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
      date: z
        .string()
        .meta({ examples: ['1991-01-15'] })
        .exactOptional(),
      published: PublishedFlagSchema.exactOptional(),
      analysis: AnalysisLevelIdSchema.exactOptional(),
      attribute_count: EventAttributeCountSchema.exactOptional(),
      timestamp: NullableTimestampSchema.exactOptional(),
      sharing_group_id: SharingGroupIdSchema.exactOptional(),
      proposal_email_lock: EventProposalEmailLockSchema.exactOptional(),
      locked: IsLockedSchema.exactOptional(),
      threat_level_id: ThreatLevelIdSchema.exactOptional(),
      publish_timestamp: TimestampSchema.exactOptional(),
      sighting_timestamp: TimestampSchema.exactOptional(),
      disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
      extends_uuid: ExtendsUUIDSchema.exactOptional(),
      event_creator_email: z.email().exactOptional(),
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
  .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
        .exactOptional(),
      success: z
        .boolean()
        .nullable()
        .meta({ description: '`true` if the event was successfully deleted, `false` if it failed' })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Event deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Could not delete Event'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/events/delete/1'] })
        .exactOptional(),
      errors: z
        .string()
        .nullable()
        .meta({
          description: 'Only present if an error occurred when deleting the event',
          examples: ['Event was not deleted.'],
        })
        .exactOptional(),
    }),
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
    z.object({
      page: PageSearchFilterSchema.exactOptional(),
      limit: LimitSearchFilterSchema.exactOptional(),
      sort: SortSearchFieldSchema.exactOptional(),
      direction: DirectionSearchFieldSchema.exactOptional(),
      minimal: z
        .boolean()
        .nullable()
        .default(false)
        .meta({
          description:
            'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
        })
        .exactOptional(),
      attribute: z
        .string()
        .nullable()
        .meta({
          description: 'Filter events matching the given string with attributes values',
          examples: ['covert channel'],
        })
        .exactOptional(),
      eventid: EventIdSchema.exactOptional(),
      datefrom: z.iso
        .date()
        .nullable()
        .meta({ description: 'Event creation date is greater or equal', examples: ['2021-03-05'] })
        .exactOptional(),
      dateuntil: z.iso
        .date()
        .nullable()
        .meta({ description: 'Event creation date is less or equal', examples: ['2021-03-05'] })
        .exactOptional(),
      org: z
        .string()
        .nullable()
        .meta({
          description: 'Filter events by matching the creator organisation name',
          examples: ['CIRCL'],
        })
        .exactOptional(),
      eventinfo: z
        .string()
        .nullable()
        .meta({
          description: 'Filter events by matching the event info text',
          examples: ['Phishing campaign'],
        })
        .exactOptional(),
      tag: TagNameSchema.exactOptional(),
      tags: z
        .array(TagNameSchema)
        .nullable()
        .meta({
          description:
            'Filter events by matching *any* of the event tags of a given list of tag names',
          examples: [['tlp:amber', 'cycat:scope="exploit"']],
        })
        .exactOptional(),
      distribution: DistributionLevelIdSchema.exactOptional(),
      sharinggroup: SharingGroupIdSchema.exactOptional(),
      analysis: AnalysisLevelIdSchema.exactOptional(),
      threatlevel: ThreatLevelIdSchema.exactOptional(),
      extending: ExtendingRestSearchFlagSchema.exactOptional(),
      extended: ExtendedRestSearchFlagSchema.exactOptional(),
      email: z
        .email()
        .nullable()
        .meta({
          description: 'Filter events by matching the event creator user email',
          examples: ['admin@admin.test'],
        })
        .exactOptional(),
      hasproposal: z
        .string()
        .nullable()
        .meta({
          description:
            'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
          examples: ['1'],
        })
        .exactOptional(),
      timestamp: z
        .string()
        .nullable()
        .meta({ description: 'Event timestamp greater or equal', examples: ['1'] })
        .exactOptional(),
      publish_timestamp: z
        .string()
        .nullable()
        .meta({ description: 'Event publish timestamp greater or equal', examples: ['1'] })
        .exactOptional(),
      searchDatefrom: z
        .string()
        .nullable()
        .meta({
          description:
            'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
          examples: ['2020-01-20'],
        })
        .exactOptional(),
      searchDateuntil: z
        .string()
        .nullable()
        .meta({
          description:
            'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
          examples: ['2020-01-20'],
        })
        .exactOptional(),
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
  .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
  .output(z.object({ Event: ExtendedEventSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsPublishEventId = os
  .route({
    method: 'POST',
    path: '/events/publish/{eventId}',
    tags: ['Events'],
    summary: 'Publish an event',
    successDescription: 'Publish event response',
  })
  .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      name: z
        .string()
        .meta({ examples: ['Publish'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Job queued'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['https://misp.local/events/alert/1'] })
        .exactOptional(),
      id: z.string().regex(/^\d+$/).exactOptional(),
    }),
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
  .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Event unpublished.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Event unpublished.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/events/unpublish/1'] })
        .exactOptional(),
    }),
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
    z.object({
      eventId: z.union([EventIdSchema, UUIDSchema]),
      tagId: TagIdSchema,
      local: IsLocalSchema,
    }),
  )
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: '`true` if the tag was successfully added, `false` if it failed' })
        .exactOptional(),
      success: z
        .string()
        .nullable()
        .meta({
          description: 'Present if the tag was successfully added',
          examples: ['Tag added.'],
        })
        .exactOptional(),
      check_publish: z.boolean().nullable().exactOptional(),
      errors: z
        .string()
        .nullable()
        .meta({ examples: ['Tag could not be added.'] })
        .exactOptional(),
    }),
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
  .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: '`true` if the tag was successfully removed, `false` if it failed' })
        .exactOptional(),
      success: z
        .string()
        .nullable()
        .meta({
          description: 'Present if the tag was successfully added',
          examples: ['Tag removed.'],
        })
        .exactOptional(),
      check_publish: z.boolean().nullable().exactOptional(),
      errors: z
        .string()
        .nullable()
        .meta({ examples: ['Tag could not be added.'] })
        .exactOptional(),
    }),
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
    z.object({
      eventId: z.union([EventIdSchema, UUIDSchema]),
      reversedns: z.boolean().exactOptional(),
      sigma_syntax_validator: z.boolean().exactOptional(),
      ods_enrich: z.boolean().exactOptional(),
      recordedfuture: z.boolean().exactOptional(),
      eupi: z.boolean().exactOptional(),
      docx_enrich: z.boolean().exactOptional(),
      passivetotal: z.boolean().exactOptional(),
      abuseipdb: z.boolean().exactOptional(),
      ransomcoindb: z.boolean().exactOptional(),
      domaintools: z.boolean().exactOptional(),
      crowdstrike_falcon: z.boolean().exactOptional(),
      google_safe_browsing: z.boolean().exactOptional(),
      geoip_country: z.boolean().exactOptional(),
      joesandbox_query: z.boolean().exactOptional(),
      crowdsec: z.boolean().exactOptional(),
      geoip_asn: z.boolean().exactOptional(),
      rbl: z.boolean().exactOptional(),
      yeti: z.boolean().exactOptional(),
      ocr_enrich: z.boolean().exactOptional(),
      onyphe: z.boolean().exactOptional(),
      odt_enrich: z.boolean().exactOptional(),
      socialscan: z.boolean().exactOptional(),
      sophoslabs_intelix: z.boolean().exactOptional(),
      mmdb_lookup: z.boolean().exactOptional(),
      vmray_submit: z.boolean().exactOptional(),
      trustar_enrich: z.boolean().exactOptional(),
      ipinfo: z.boolean().exactOptional(),
      backscatter_io: z.boolean().exactOptional(),
      ipasn: z.boolean().exactOptional(),
      urlscan: z.boolean().exactOptional(),
      threatcrowd: z.boolean().exactOptional(),
      html_to_markdown: z.boolean().exactOptional(),
      yara_query: z.boolean().exactOptional(),
      sigma_queries: z.boolean().exactOptional(),
      xforceexchange: z.boolean().exactOptional(),
      whois: z.boolean().exactOptional(),
      pdf_enrich: z.boolean().exactOptional(),
      threatfox: z.boolean().exactOptional(),
      clamav: z.boolean().exactOptional(),
      vmware_nsx: z.boolean().exactOptional(),
      'sigmf-expand': z.boolean().exactOptional(),
      urlhaus: z.boolean().exactOptional(),
      stix2_pattern_syntax_validator: z.boolean().exactOptional(),
      censys_enrich: z.boolean().exactOptional(),
      variotdbs: z.boolean().exactOptional(),
      joesandbox_submit: z.boolean().exactOptional(),
      virustotal_public: z.boolean().exactOptional(),
      macaddress_io: z.boolean().exactOptional(),
      mcafee_insights_enrich: z.boolean().exactOptional(),
      countrycode: z.boolean().exactOptional(),
      shodan: z.boolean().exactOptional(),
      dnsdb_query: z.boolean().exactOptional(),
      greynoise: z.boolean().exactOptional(),
      xlsx_enrich: z.boolean().exactOptional(),
      lastline_submit: z.boolean().exactOptional(),
      assemblyline_submit: z.boolean().exactOptional(),
      hashlookup: z.boolean().exactOptional(),
      apivoid: z.boolean().exactOptional(),
      lastline_query: z.boolean().exactOptional(),
      eql: z.boolean().exactOptional(),
      cuckoo_submit: z.boolean().exactOptional(),
      hyasinsight: z.boolean().exactOptional(),
      assemblyline_query: z.boolean().exactOptional(),
      circl_passivedns: z.boolean().exactOptional(),
      securitytrails: z.boolean().exactOptional(),
      hashdd: z.boolean().exactOptional(),
      geoip_city: z.boolean().exactOptional(),
      qrcode: z.boolean().exactOptional(),
      sourcecache: z.boolean().exactOptional(),
      threatminer: z.boolean().exactOptional(),
      cytomic_orion: z.boolean().exactOptional(),
      iprep: z.boolean().exactOptional(),
      qintel_qsentry: z.boolean().exactOptional(),
      wiki: z.boolean().exactOptional(),
      cve: z.boolean().exactOptional(),
      btc_scam_check: z.boolean().exactOptional(),
      whoisfreaks: z.boolean().exactOptional(),
      google_search: z.boolean().exactOptional(),
      malwarebazaar: z.boolean().exactOptional(),
      intel471: z.boolean().exactOptional(),
      btc_steroids: z.boolean().exactOptional(),
      mwdb: z.boolean().exactOptional(),
      dbl_spamhaus: z.boolean().exactOptional(),
      onyphe_full: z.boolean().exactOptional(),
      ipqs_fraud_and_risk_scoring: z.boolean().exactOptional(),
      farsight_passivedns: z.boolean().exactOptional(),
      cve_advanced: z.boolean().exactOptional(),
      cpe: z.boolean().exactOptional(),
      'passive-ssh': z.boolean().exactOptional(),
      vulners: z.boolean().exactOptional(),
      yara_syntax_validator: z.boolean().exactOptional(),
      jinja_template_rendering: z.boolean().exactOptional(),
      virustotal: z.boolean().exactOptional(),
      macvendors: z.boolean().exactOptional(),
      vulndb: z.boolean().exactOptional(),
      circl_passivessl: z.boolean().exactOptional(),
      dns: z.boolean().exactOptional(),
      otx: z.boolean().exactOptional(),
      bgpranking: z.boolean().exactOptional(),
      extract_url_components: z.boolean().exactOptional(),
      'intelmq_eventdb.experimental': z.boolean().exactOptional(),
      apiosintds: z.boolean().exactOptional(),
      pptx_enrich: z.boolean().exactOptional(),
      hibp: z.boolean().exactOptional(),
    }),
  )
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ description: 'Present and `true` if the event was successfully enriched.' })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ description: 'Status message of the operation.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['enrichEvent'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['enrichEvent'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/events/enrichEvent/1'] })
        .exactOptional(),
      data: z
        .string()
        .meta({ examples: ['#1 attributes have been created during the enrichment process.'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
