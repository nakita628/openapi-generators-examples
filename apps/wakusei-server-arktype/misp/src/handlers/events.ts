import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'value?': AttributeValueSchema,
      'type?': AttributeTypeSchema,
      'category?': AttributeCategorySchema,
      'org?': type(OrganisationIdSchema).or(OrganisationNameSchema),
      'tags?': TagsRestSearchFilterSchema,
      'event_tags?': TagsRestSearchFilterSchema,
      'searchall?': SearchAllRestSearchFilterSchema,
      'from?': DateRestSearchFilterSchema,
      'to?': DateRestSearchFilterSchema,
      'last?': LastRestSearchFilterSchema,
      'eventid?': EventIdSchema,
      'withAttachments?': WithAttachmentsRestSearchFilterSchema,
      'sharinggroup?': SharingGroupIDRestSearchFilterSchema,
      'metadata?': MetadataRestSearchFilterSchema,
      'uuid?': UUIDSchema,
      'publish_timestamp?': TimestampSchema,
      'timestamp?': TimestampSchema,
      'published?': PublishedFlagSchema,
      'enforceWarninglist?': EnforceWarninglistRestSearchFilterSchema,
      'sgReferenceOnly?': type('boolean').describe('Will only return the sharing group ID'),
      'requested_attributes?': RequestedAttributesRestSearchFilterSchema,
      'includeContext?': IncludeContextRestSearchFlagSchema,
      'headerless?': HeaderlessRestSearchFlagSchema,
      'includeWarninglistHits?': IncludeWarninglistHitsRestSearchFlagSchema,
      'attackGalaxy?': AttackGalaxyRestSearchFilterSchema,
      'to_ids?': ToIDSSchema,
      'deleted?': SoftDeletedFlagValuesToIncludeSchema,
      'excludeLocalTags?': ExcludeLocalTagsRestSearchFilterSchema,
      'date?': DateRestSearchFilterSchema,
      'includeSightingdb?': IncludeSightingDbRestSearchFlagSchema,
      'tag?': TagNameSchema,
      'object_relation?': ObjectRelationRestSearchFilterSchema,
      'threat_level_id?': ThreatLevelIdSchema,
      'extending?': ExtendingRestSearchFlagSchema,
      'extended?': ExtendedRestSearchFlagSchema,
      'returnFormat?': EventsRestSearchReturnFormatSchema,
    }),
  )
  .output(type({ 'response?': EventRestSearchListSchema }))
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
    type({
      eventId: type(EventIdSchema).or(UUIDSchema),
      'org_id?': OrganisationIdSchema,
      'distribution?': DistributionLevelIdSchema,
      'info?': EventInfoSchema,
      'orgc_id?': OrganisationIdSchema,
      'uuid?': UUIDSchema,
      'date?': type('string'),
      'published?': PublishedFlagSchema,
      'analysis?': AnalysisLevelIdSchema,
      'attribute_count?': EventAttributeCountSchema,
      'timestamp?': NullableTimestampSchema,
      'sharing_group_id?': SharingGroupIdSchema,
      'proposal_email_lock?': EventProposalEmailLockSchema,
      'locked?': IsLockedSchema,
      'threat_level_id?': ThreatLevelIdSchema,
      'publish_timestamp?': TimestampSchema,
      'sighting_timestamp?': TimestampSchema,
      'disable_correlation?': DisableCorrelationFlagSchema,
      'extends_uuid?': ExtendsUUIDSchema,
      'event_creator_email?': type('string.email'),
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
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'success?': type('boolean | null').describe(
        '`true` if the event was successfully deleted, `false` if it failed',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'errors?': type('string | null').describe(
        'Only present if an error occurred when deleting the event',
      ),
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
    type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'sort?': SortSearchFieldSchema,
      'direction?': DirectionSearchFieldSchema,
      'minimal?': type('boolean | null').describe(
        'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
      ),
      'attribute?': type('string | null').describe(
        'Filter events matching the given string with attributes values',
      ),
      'eventid?': EventIdSchema,
      'datefrom?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Event creation date is greater or equal'),
      'dateuntil?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Event creation date is less or equal'),
      'org?': type('string | null').describe(
        'Filter events by matching the creator organisation name',
      ),
      'eventinfo?': type('string | null').describe('Filter events by matching the event info text'),
      'tag?': TagNameSchema,
      'tags?': type(type(TagNameSchema).array())
        .or('null')
        .describe('Filter events by matching *any* of the event tags of a given list of tag names'),
      'distribution?': DistributionLevelIdSchema,
      'sharinggroup?': SharingGroupIdSchema,
      'analysis?': AnalysisLevelIdSchema,
      'threatlevel?': ThreatLevelIdSchema,
      'extending?': ExtendingRestSearchFlagSchema,
      'extended?': ExtendedRestSearchFlagSchema,
      'email?': type('string.email | null').describe(
        'Filter events by matching the event creator user email',
      ),
      'hasproposal?': type('string | null').describe(
        'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
      ),
      'timestamp?': type('string | null').describe('Event timestamp greater or equal'),
      'publish_timestamp?': type('string | null').describe(
        'Event publish timestamp greater or equal',
      ),
      'searchDatefrom?': type('string | null').describe(
        'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
      ),
      'searchDateuntil?': type('string | null').describe(
        'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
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
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
  .output(type({ 'Event?': ExtendedEventSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsPublishEventId = os
  .route({
    method: 'POST',
    path: '/events/publish/{eventId}',
    tags: ['Events'],
    summary: 'Publish an event',
    successDescription: 'Publish event response',
  })
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'id?': type('string').and(/^\d+$/),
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
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({ eventId: type(EventIdSchema).or(UUIDSchema), tagId: TagIdSchema, local: IsLocalSchema }),
  )
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the tag was successfully added, `false` if it failed',
      ),
      'success?': type('string | null').describe('Present if the tag was successfully added'),
      'check_publish?': 'boolean | null',
      'errors?': 'string | null',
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
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema), tagId: TagIdSchema }))
  .output(
    type({
      'saved?': type('boolean').describe(
        '`true` if the tag was successfully removed, `false` if it failed',
      ),
      'success?': type('string | null').describe('Present if the tag was successfully added'),
      'check_publish?': 'boolean | null',
      'errors?': 'string | null',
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
    type({
      eventId: type(EventIdSchema).or(UUIDSchema),
      'reversedns?': type('boolean'),
      'sigma_syntax_validator?': type('boolean'),
      'ods_enrich?': type('boolean'),
      'recordedfuture?': type('boolean'),
      'eupi?': type('boolean'),
      'docx_enrich?': type('boolean'),
      'passivetotal?': type('boolean'),
      'abuseipdb?': type('boolean'),
      'ransomcoindb?': type('boolean'),
      'domaintools?': type('boolean'),
      'crowdstrike_falcon?': type('boolean'),
      'google_safe_browsing?': type('boolean'),
      'geoip_country?': type('boolean'),
      'joesandbox_query?': type('boolean'),
      'crowdsec?': type('boolean'),
      'geoip_asn?': type('boolean'),
      'rbl?': type('boolean'),
      'yeti?': type('boolean'),
      'ocr_enrich?': type('boolean'),
      'onyphe?': type('boolean'),
      'odt_enrich?': type('boolean'),
      'socialscan?': type('boolean'),
      'sophoslabs_intelix?': type('boolean'),
      'mmdb_lookup?': type('boolean'),
      'vmray_submit?': type('boolean'),
      'trustar_enrich?': type('boolean'),
      'ipinfo?': type('boolean'),
      'backscatter_io?': type('boolean'),
      'ipasn?': type('boolean'),
      'urlscan?': type('boolean'),
      'threatcrowd?': type('boolean'),
      'html_to_markdown?': type('boolean'),
      'yara_query?': type('boolean'),
      'sigma_queries?': type('boolean'),
      'xforceexchange?': type('boolean'),
      'whois?': type('boolean'),
      'pdf_enrich?': type('boolean'),
      'threatfox?': type('boolean'),
      'clamav?': type('boolean'),
      'vmware_nsx?': type('boolean'),
      'sigmf-expand?': type('boolean'),
      'urlhaus?': type('boolean'),
      'stix2_pattern_syntax_validator?': type('boolean'),
      'censys_enrich?': type('boolean'),
      'variotdbs?': type('boolean'),
      'joesandbox_submit?': type('boolean'),
      'virustotal_public?': type('boolean'),
      'macaddress_io?': type('boolean'),
      'mcafee_insights_enrich?': type('boolean'),
      'countrycode?': type('boolean'),
      'shodan?': type('boolean'),
      'dnsdb_query?': type('boolean'),
      'greynoise?': type('boolean'),
      'xlsx_enrich?': type('boolean'),
      'lastline_submit?': type('boolean'),
      'assemblyline_submit?': type('boolean'),
      'hashlookup?': type('boolean'),
      'apivoid?': type('boolean'),
      'lastline_query?': type('boolean'),
      'eql?': type('boolean'),
      'cuckoo_submit?': type('boolean'),
      'hyasinsight?': type('boolean'),
      'assemblyline_query?': type('boolean'),
      'circl_passivedns?': type('boolean'),
      'securitytrails?': type('boolean'),
      'hashdd?': type('boolean'),
      'geoip_city?': type('boolean'),
      'qrcode?': type('boolean'),
      'sourcecache?': type('boolean'),
      'threatminer?': type('boolean'),
      'cytomic_orion?': type('boolean'),
      'iprep?': type('boolean'),
      'qintel_qsentry?': type('boolean'),
      'wiki?': type('boolean'),
      'cve?': type('boolean'),
      'btc_scam_check?': type('boolean'),
      'whoisfreaks?': type('boolean'),
      'google_search?': type('boolean'),
      'malwarebazaar?': type('boolean'),
      'intel471?': type('boolean'),
      'btc_steroids?': type('boolean'),
      'mwdb?': type('boolean'),
      'dbl_spamhaus?': type('boolean'),
      'onyphe_full?': type('boolean'),
      'ipqs_fraud_and_risk_scoring?': type('boolean'),
      'farsight_passivedns?': type('boolean'),
      'cve_advanced?': type('boolean'),
      'cpe?': type('boolean'),
      'passive-ssh?': type('boolean'),
      'vulners?': type('boolean'),
      'yara_syntax_validator?': type('boolean'),
      'jinja_template_rendering?': type('boolean'),
      'virustotal?': type('boolean'),
      'macvendors?': type('boolean'),
      'vulndb?': type('boolean'),
      'circl_passivessl?': type('boolean'),
      'dns?': type('boolean'),
      'otx?': type('boolean'),
      'bgpranking?': type('boolean'),
      'extract_url_components?': type('boolean'),
      'intelmq_eventdb.experimental?': type('boolean'),
      'apiosintds?': type('boolean'),
      'pptx_enrich?': type('boolean'),
      'hibp?': type('boolean'),
    }),
  )
  .output(
    type({
      'saved?': type('boolean').describe(
        'Present and `true` if the event was successfully enriched.',
      ),
      'success?': type('boolean').describe('Status message of the operation.'),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'data?': 'string',
      'id?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
