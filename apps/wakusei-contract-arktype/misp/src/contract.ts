import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnalysisLevelIdSchema,
  AnalystDataIDSchema,
  AnalystDataTypeSchema,
  AnalystNoteSchema,
  AnalystObjectTypeSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  AttackGalaxyRestSearchFilterSchema,
  AttributeCategorySchema,
  AttributeCommentSchema,
  AttributeIdSchema,
  AttributeListSchema,
  AttributeRestSearchFilterSchema,
  AttributeRestSearchListSchema,
  AttributeSchema,
  AttributeStatisticsResponseSchema,
  AttributeTypeSchema,
  AttributeValueSchema,
  AuthKeyIdSchema,
  AuthKeyRawSchema,
  AuthKeySchema,
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionDescriptionSchema,
  CollectionFullNoElementsSchema,
  CollectionFullSchema,
  CollectionIdSchema,
  CollectionTypeSchema,
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  DescribeAttributeTypesResponseSchema,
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
  EventReportIdSchema,
  EventReportNameSchema,
  EventReportSchema,
  EventReportValueSchema,
  EventRestSearchListSchema,
  EventsRestSearchReturnFormatSchema,
  ExcludeLocalTagsRestSearchFilterSchema,
  ExtendedEventListSchema,
  ExtendedEventSchema,
  ExtendedGalaxyClusterSchema,
  ExtendedGalaxySchema,
  ExtendedObjectSchema,
  ExtendedRestSearchFlagSchema,
  ExtendedTagSchema,
  ExtendedTaxonomyEntrySchema,
  ExtendedUserSchema,
  ExtendingRestSearchFlagSchema,
  ExtendsUUIDSchema,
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
  FullSharingGroupBlueprintSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  GalaxyIdSchema,
  GalaxyMispFormatSchema,
  GalaxySchema,
  GalaxyValueSearchFilterSchema,
  HeaderlessRestSearchFlagSchema,
  HideTagFlagSchema,
  ImportGalaxyClusterItemSchema,
  IncludeContextRestSearchFlagSchema,
  IncludeSightingDbRestSearchFlagSchema,
  IncludeWarninglistHitsRestSearchFlagSchema,
  IsCustomGalaxySchema,
  IsExportableSchema,
  IsGalaxySchema,
  IsInheritedSchema,
  IsLocalSchema,
  IsLockedSchema,
  IsReadOnlySchema,
  LastRestSearchFilterSchema,
  LimitSearchFilterSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogSchema,
  LogTitleSchema,
  MetadataRestSearchFilterSchema,
  MinimalAnalystDataEmptySchema,
  MinimalAnalystDataSchema,
  MispSettingSchema,
  ModelIdSchema,
  ModelNameSchema,
  NoticelistIdSchema,
  NoticelistSchema,
  NullableMicroTimestampSchema,
  NullableObjectRelationSchema,
  NullableTimestampSchema,
  ObjectIdSchema,
  ObjectRelationRestSearchFilterSchema,
  ObjectRelationSchema,
  ObjectRestSearchFilterSchema,
  ObjectRestSearchListSchema,
  ObjectSchema,
  ObjectTemplateIdSchema,
  OrganisationIdSchema,
  OrganisationListSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  PhpServerSettingSchema,
  PublishedFlagSchema,
  RequestedAttributesRestSearchFilterSchema,
  SearchAllRestSearchFilterSchema,
  ServerIdSchema,
  ServerListSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerPackageVersionSchema,
  ServerSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  SharingGroupIDRestSearchFilterSchema,
  SharingGroupIdSchema,
  SharingGroupListItemSchema,
  SharingGroupNoIdSchema,
  SharingGroupOrganisationSchema,
  SharingGroupSchema,
  SharingGroupServerIdSchema,
  SharingGroupServerSchema,
  SightingIdSchema,
  SightingSchema,
  SoftDeletedFlagSchema,
  SoftDeletedFlagValuesToIncludeSchema,
  SortSearchFieldSchema,
  TagCollectionIdSchema,
  TagColourSchema,
  TagIdSchema,
  TagListSchema,
  TagNameSchema,
  TagNoIdSchema,
  TagNumericalValueSchema,
  TagSchema,
  TagsRestSearchFilterSchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyIdSchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExportSchema,
  TaxonomySchema,
  TaxonomyValueExportSchema,
  ThreatLevelIdSchema,
  TimestampSchema,
  ToIDSSchema,
  UUIDSchema,
  UpdateServerResultItemSchema,
  UserIdSchema,
  UserListSchema,
  UserNoIdSchema,
  UserSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  UserSettingSchema,
  WarninglistIdSchema,
  WarninglistSchema,
  WithAttachmentsRestSearchFilterSchema,
  WorkersStatusSchema,
} from './components'

export const contract = {
  postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType: oc
    .route({
      method: 'POST',
      path: '/analystData/add/{analystType}/{analystObjectUUID}/{analystObjectType}',
      tags: ['Analyst Data'],
      summary: 'Add analyst data',
      successDescription:
        'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
    })
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    )
    .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema)),
  postAnalystDataEditAnalystTypeAnalystDataID: oc
    .route({
      method: 'POST',
      path: '/analystData/edit/{analystType}/{analystDataID}',
      tags: ['Analyst Data'],
      summary: 'Edit analyst data',
      successDescription:
        'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
    })
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    )
    .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema)),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: oc
    .route({
      method: 'DELETE',
      path: '/analystData/delete/{analystType}/{analystDataID}',
      tags: ['Analyst Data'],
      summary: 'Delete Analyst data',
      successDescription: 'Delete analyst data response',
    })
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    )
    .output(type({ 'message?': 'string' })),
  getAnalystDataIndexAnalystType: oc
    .route({
      method: 'GET',
      path: '/analystData/index/{analystType}',
      tags: ['Analyst Data'],
      summary: 'List Analyst data',
      successDescription: 'A list of Analyst Data',
    })
    .input(type({ analystType: AnalystDataTypeSchema }))
    .output(
      type(
        type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      ).array(),
    ),
  getAnalystDataViewAnalystTypeAnalystDataID: oc
    .route({
      method: 'GET',
      path: '/analystData/view/{analystType}/{analystDataID}',
      tags: ['Analyst Data'],
      summary: 'Get Analyst Data by ID',
      successDescription:
        'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
    })
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    )
    .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema)),
  postAnalystDataIndexMinimal: oc
    .route({
      method: 'POST',
      path: '/analystData/indexMinimal',
      tags: ['Analyst Data'],
      summary: 'List minimal Analyst data',
      successDescription:
        'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
    })
    .input(
      type({ 'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()) }),
    )
    .output(type(MinimalAnalystDataSchema).or(MinimalAnalystDataEmptySchema)),
  postAttributesRestSearch: oc
    .route({
      method: 'POST',
      path: '/attributes/restSearch',
      tags: ['Attributes'],
      summary: '[restSearch] Get a filtered and paginated list of attributes',
      description: '**This is the recommended endpoint for searching attributes.**\n',
      successDescription: 'Rest search attributes response',
    })
    .input(AttributeRestSearchFilterSchema)
    .output(type({ 'response?': type({ 'Attribute?': AttributeRestSearchListSchema }) })),
  postAttributesAddEventId: oc
    .route({
      method: 'POST',
      path: '/attributes/add/{eventId}',
      tags: ['Attributes'],
      summary: 'Add an attribute',
      successDescription: 'An attribute',
    })
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        'event_id?': EventIdSchema,
        'object_id?': ObjectIdSchema,
        'object_relation?': NullableObjectRelationSchema,
        'category?': AttributeCategorySchema,
        'type?': AttributeTypeSchema,
        'value?': AttributeValueSchema,
        'to_ids?': ToIDSSchema,
        'uuid?': UUIDSchema,
        'timestamp?': NullableTimestampSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'comment?': AttributeCommentSchema,
        'deleted?': SoftDeletedFlagSchema,
        'disable_correlation?': DisableCorrelationFlagSchema,
        'first_seen?': type(NullableMicroTimestampSchema).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'last_seen?': type(NullableMicroTimestampSchema).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'Tag?': type(TagSchema).array(),
        'Galaxy?': type(GalaxySchema).array(),
      }),
    )
    .output(type({ 'Attribute?': AttributeSchema })),
  putAttributesEditAttributeId: oc
    .route({
      method: 'PUT',
      path: '/attributes/edit/{attributeId}',
      tags: ['Attributes'],
      summary: 'Edit an attribute',
      successDescription: 'An attribute',
    })
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'Attribute?': AttributeSchema })),
  deleteAttributesDeleteAttributeId: oc
    .route({
      method: 'DELETE',
      path: '/attributes/delete/{attributeId}',
      tags: ['Attributes'],
      summary: 'Delete an attribute',
      successDescription: 'Delete attribute response',
    })
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'message?': 'string' })),
  postAttributesRestoreAttributeId: oc
    .route({
      method: 'POST',
      path: '/attributes/restore/{attributeId}',
      tags: ['Attributes'],
      summary: 'Restore an attribute',
      successDescription: 'An attribute',
    })
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'Attribute?': AttributeSchema })),
  postAttributesAddTagAttributeIdTagIdLocalLocal: oc
    .route({
      method: 'POST',
      path: '/attributes/addTag/{attributeId}/{tagId}/local:{local}',
      tags: ['Attributes'],
      summary: 'Add tag(s) to attribute(s)',
      description: 'Add one or multiple tags to one or multiple attributes',
      successDescription: 'Add attribute tag response',
    })
    .input(
      type({
        attributeId: type('string'),
        tagId: type('string'),
        local: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
        'attribute?': type('string').describe('Attribute ID when path param id is not set'),
        'attribute_ids?': type('string').describe(
          "JSON encoded array of attribute IDs when id is 'selected'",
        ),
        'tag?': type('string').describe(
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
        ),
      }),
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
    ),
  postAttributesRemoveTagAttributeIdTagId: oc
    .route({
      method: 'POST',
      path: '/attributes/removeTag/{attributeId}/{tagId}',
      tags: ['Attributes'],
      summary: 'Remove a tag from an attribute',
      successDescription: 'Remove attribute tag response',
    })
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema), tagId: TagIdSchema }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully removed, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    ),
  getAttributes: oc
    .route({
      method: 'GET',
      path: '/attributes',
      tags: ['Attributes'],
      summary: 'Get a list of attributes',
      successDescription: 'A list of attributes',
    })
    .output(AttributeListSchema),
  getAttributesViewAttributeId: oc
    .route({
      method: 'GET',
      path: '/attributes/view/{attributeId}',
      tags: ['Attributes'],
      summary: 'Get an attribute by ID',
      successDescription: 'An attribute',
    })
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'Attribute?': AttributeSchema })),
  getAttributesGetAttributeByB64ValueBase64Value: oc
    .route({
      method: 'GET',
      path: '/attributes/getAttributeByB64Value/{base64Value}',
      tags: ['Attributes'],
      summary: 'Get attribute(s) by value',
      description:
        'Search for attributes by their value and return full attribute details including ID.\nThis endpoint allows efficient lookup of attributes directly in the database using indexed columns.\nThe attribute value must be base64 encoded in the URL path.\n\n**Example usage:**\n```bash\n# Encode the attribute value to base64\nVALUE="192.168.1.1"\nBASE64=$(echo -n "$VALUE" | base64 -w0)\n\n# Query the API\ncurl -H "Authorization: YOUR_API_KEY" \\\n     -H "Accept: application/json" \\\n     "https://misp.local/attributes/getid/${BASE64}"\n```\n',
      successDescription: 'List of matching attributes',
    })
    .input(type({ base64Value: type('string') }))
    .output(type(AttributeSchema).array()),
  getAttributesAttributeStatisticsContextPercentage: oc
    .route({
      method: 'GET',
      path: '/attributes/attributeStatistics/{context}/{percentage}',
      tags: ['Attributes'],
      summary: 'Get the count of attributes per category',
      successDescription: 'Attribute statistics response',
    })
    .input(
      type({
        context: type("'type' | 'category'"),
        percentage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AttributeStatisticsResponseSchema),
  getAttributesDescribeTypes: oc
    .route({
      method: 'GET',
      path: '/attributes/describeTypes',
      tags: ['Attributes'],
      summary: 'Get a list of the available attribute types',
      successDescription: 'Describe attribute categories and types response',
    })
    .output(DescribeAttributeTypesResponseSchema),
  postAttributesEnrichAttributeId: oc
    .route({
      method: 'POST',
      path: '/attributes/enrich/{attributeId}',
      tags: ['Attributes'],
      summary: 'Enrich an attribute with the given modules',
      successDescription: 'Enrich attribute response',
    })
    .input(
      type({
        attributeId: type(AttributeIdSchema).or(UUIDSchema),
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
          'Present and `true` if the attribute was successfully enriched.',
        ),
        'success?': type('boolean').describe('Status message of the operation.'),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postCollectionsAdd: oc
    .route({
      method: 'POST',
      path: '/collections/add',
      tags: ['Collections'],
      summary: 'Add a collection',
      successDescription: 'A collection',
    })
    .input(type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema))
    .output(type({ 'Collection?': CollectionAddEditSchema })),
  postCollectionsEditCollectionId: oc
    .route({
      method: 'POST',
      path: '/collections/edit/{collectionId}',
      tags: ['Collections'],
      summary: 'Edit a collection',
      successDescription: 'A collection',
    })
    .input(
      type({
        collectionId: type(CollectionIdSchema).or(UUIDSchema),
        'type?': CollectionTypeSchema,
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
        'description?': CollectionDescriptionSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
      }),
    )
    .output(type({ 'Collection?': CollectionAddEditSchema })),
  deleteCollectionsDeleteCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/collections/delete/{collectionId}',
      tags: ['Collections'],
      summary: 'Delete a collection',
      successDescription: 'Delete collection response',
    })
    .input(type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': ModelIdSchema,
      }),
    ),
  getCollectionsViewCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/view/{collectionId}',
      tags: ['Collections'],
      summary: 'View a collection by ID',
      successDescription: 'A collection',
    })
    .input(type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) }))
    .output(type({ 'Collection?': CollectionFullSchema })),
  postCollectionsIndexFilter: oc
    .route({
      method: 'POST',
      path: '/collections/index/{filter}',
      tags: ['Collections'],
      summary: 'Get a list of collections with optional filtering',
      successDescription: 'A list of collections',
    })
    .input(
      type({
        filter: type("'my_collections' | 'org_collections'"),
        'Collection.uuid?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'Collection.type?': type('string'),
        'Collection.name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
      }),
    )
    .output(type(type({ 'Collection?': CollectionFullNoElementsSchema })).array()),
  getEventReportsViewEventReportId: oc
    .route({
      method: 'GET',
      path: '/eventReports/view/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Get event report by ID',
      successDescription: 'An Event Report',
    })
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
    .output(type({ 'EventReport?': EventReportSchema })),
  postEventReportsAddEventId: oc
    .route({
      method: 'POST',
      path: '/eventReports/add/{eventId}',
      tags: ['Event Report'],
      summary: 'Add Event Report',
      successDescription: 'An Event Report',
    })
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        'uuid?': UUIDSchema,
        'event_id?': EventIdSchema,
        'name?': EventReportNameSchema,
        'content?': EventReportValueSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'timestamp?': NullableTimestampSchema,
        'deleted?': SoftDeletedFlagSchema,
      }),
    )
    .output(type({ 'EventReport?': EventReportSchema })),
  postEventReportsEditEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/edit/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Edit Event Report',
      successDescription: 'An Event Report',
    })
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
    .output(type({ 'EventReport?': EventReportSchema })),
  postEventReportsDeleteEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/delete/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Delete Event Report',
      successDescription: 'Delete event report response',
    })
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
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
    ),
  postEventReportsDeleteEventReportIdHardDelete: oc
    .route({
      method: 'POST',
      path: '/eventReports/delete/{eventReportId}/{hardDelete}',
      tags: ['Event Report'],
      summary: 'Hard Delete Event Report',
      successDescription: 'Delete event report response',
    })
    .input(
      type({
        eventReportId: type(EventReportIdSchema).or(UUIDSchema),
        hardDelete: type("'0' | '1'"),
      }),
    )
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
    ),
  postEventReportsRestoreEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/restore/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Restore Event Report',
      successDescription: 'Restore Event Report response',
    })
    .input(type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) }))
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
    ),
  getEventReportsIndex: oc
    .route({
      method: 'GET',
      path: '/eventReports/index',
      tags: ['Event Report'],
      summary: 'Get event reports',
      successDescription: 'Get a list of Event Report',
    })
    .output(type(type({ 'EventReport?': EventReportSchema })).array()),
  postEventReportsImportReportFromUrlEventId: oc
    .route({
      method: 'POST',
      path: '/eventReports/importReportFromUrl/{eventId}',
      tags: ['Event Report'],
      summary: 'Import Report From URL',
      successDescription: 'Import from URL Event Report response',
    })
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema), 'url?': type('string') }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the event report was successfully created, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event report was successfully created, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    ),
  postEventsRestSearch: oc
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
    .output(type({ 'response?': EventRestSearchListSchema })),
  postEventsAdd: oc
    .route({
      method: 'POST',
      path: '/events/add',
      tags: ['Events'],
      summary: 'Add event',
      successDescription: 'A freshly created event',
    })
    .input(EventNoIdSchema)
    .output(EditedEventSchema),
  putEventsEditEventId: oc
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
    .output(EditedEventSchema),
  deleteEventsDeleteEventId: oc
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
    ),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'Get a list of events',
      successDescription: 'A list of events with extended properties',
    })
    .output(ExtendedEventListSchema),
  postEventsIndex: oc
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
        'eventinfo?': type('string | null').describe(
          'Filter events by matching the event info text',
        ),
        'tag?': TagNameSchema,
        'tags?': type(type(TagNameSchema).array())
          .or('null')
          .describe(
            'Filter events by matching *any* of the event tags of a given list of tag names',
          ),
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
    .output(ExtendedEventListSchema),
  getEventsViewEventId: oc
    .route({
      method: 'GET',
      path: '/events/view/{eventId}',
      tags: ['Events'],
      summary: 'Get event by ID',
      successDescription: 'An event with extended properties',
    })
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(type({ 'Event?': ExtendedEventSchema })),
  postEventsPublishEventId: oc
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
    ),
  postEventsUnpublishEventId: oc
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
    ),
  postEventsAddTagEventIdTagIdLocalLocal: oc
    .route({
      method: 'POST',
      path: '/events/addTag/{eventId}/{tagId}/local:{local}',
      tags: ['Events'],
      summary: 'Add event tag',
      successDescription: 'Add event tag response',
    })
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        tagId: TagIdSchema,
        local: IsLocalSchema,
      }),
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
    ),
  postEventsRemoveTagEventIdTagId: oc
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
    ),
  postEventsEnrichEventEventId: oc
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
    ),
  getGalaxies: oc
    .route({
      method: 'GET',
      path: '/galaxies',
      tags: ['Galaxies'],
      summary: 'Get galaxies',
      successDescription: 'A list of galaxies',
    })
    .output(type(type({ 'Galaxy?': GalaxySchema })).array()),
  postGalaxies: oc
    .route({
      method: 'POST',
      path: '/galaxies',
      tags: ['Galaxies'],
      summary: 'Search galaxies',
      successDescription: 'A list of galaxies',
    })
    .input(type({ 'value?': GalaxyValueSearchFilterSchema }))
    .output(type(type({ 'Galaxy?': GalaxySchema })).array()),
  getGalaxiesViewGalaxyId: oc
    .route({
      method: 'GET',
      path: '/galaxies/view/{galaxyId}',
      tags: ['Galaxies'],
      summary: 'Get galaxy by ID',
      successDescription: 'A extended galaxy response',
    })
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(ExtendedGalaxySchema),
  postGalaxiesUpdate: oc
    .route({
      method: 'POST',
      path: '/galaxies/update',
      tags: ['Galaxies'],
      summary: 'Force update the galaxies with the galaxy json definitions',
      successDescription: 'Update galaxies response',
    })
    .output(
      type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxies were successfully updated.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxies were successfully updated.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  deleteGalaxiesDeleteGalaxyId: oc
    .route({
      method: 'DELETE',
      path: '/galaxies/delete/{galaxyId}',
      tags: ['Galaxies'],
      summary: 'Delete a galaxy',
      successDescription: 'Delete galaxy response',
    })
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully removed.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully removed.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postGalaxiesImport: oc
    .route({
      method: 'POST',
      path: '/galaxies/import',
      tags: ['Galaxies'],
      summary: 'Import a galaxy cluster',
      successDescription: 'Import galaxy cluster response',
    })
    .input(type(ImportGalaxyClusterItemSchema).array())
    .output(
      type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully imported.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully imported.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postGalaxiesExportGalaxyId: oc
    .route({
      method: 'POST',
      path: '/galaxies/export/{galaxyId}',
      tags: ['Galaxies'],
      summary: 'Export galaxy clusters',
      successDescription: 'Export galaxy clusters response',
    })
    .input(
      type({
        galaxyId: type(GalaxyIdSchema).or(UUIDSchema),
        'Galaxy?': type({
          'default?': type('boolean').describe(
            'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'custom?': type('boolean').describe(
            'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'distribution?': type(DistributionLevelIdSchema)
            .or(type(DistributionLevelIdSchema).array())
            .describe(
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
            ),
          'format?': type("'default' | 'misp-galaxy'").describe(
            'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
          ),
          'download?': type('boolean').describe(
            'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
          ),
        }),
      }),
    )
    .output(type(type(GalaxyClusterSchema).array()).or(GalaxyMispFormatSchema)),
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal: oc
    .route({
      method: 'POST',
      path: '/galaxies/attachCluster/{attachTargetId}/{attachTargetType}/local:{local}',
      tags: ['Galaxies'],
      summary: 'Attach the galaxy cluster tag a given entity',
      successDescription: 'Attach galaxy cluster response',
    })
    .input(
      type({
        attachTargetId: type(type(EventIdSchema).or(AttributeIdSchema)).or(TagCollectionIdSchema),
        attachTargetType: type("'event' | 'attribute' | 'tag_collection'"),
        local: IsLocalSchema,
        'Galaxy?': type({
          'target_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Target galaxy cluster to attach.'),
        }),
      }),
    )
    .output(
      type({
        'saved?': type('boolean').describe(
          'Present and `true` if the galaxy cluster was successfully attached.',
        ),
        'success?': type('string').describe('Status message of the operation.'),
        'check_publish?': 'boolean',
      }),
    ),
  postGalaxyClustersAddGalaxyId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/add/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Add galaxy cluster',
      successDescription: 'Galaxy cluster by ID response',
    })
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(type({ 'GalaxyCluster?': GalaxyClusterSchema })),
  putGalaxyClustersEditGalaxyClusterId: oc
    .route({
      method: 'PUT',
      path: '/galaxy_clusters/edit/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Edit galaxy cluster',
      successDescription: 'Galaxy cluster by ID response',
    })
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(type({ 'GalaxyCluster?': GalaxyClusterSchema })),
  getGalaxyClustersIndexGalaxyId: oc
    .route({
      method: 'GET',
      path: '/galaxy_clusters/index/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Get galaxy clusters',
      successDescription: 'Get galaxy clusters response',
    })
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array()),
  postGalaxyClustersIndexGalaxyId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/index/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Search galaxy clusters',
      successDescription: 'Get galaxy clusters response',
    })
    .input(
      type({
        galaxyId: type(GalaxyIdSchema).or(UUIDSchema),
        'context?': type("'all' | 'default' | 'org' | 'deleted'"),
        'searchall?': type('string').describe(
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
        ),
      }),
    )
    .output(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array()),
  getGalaxyClustersViewGalaxyClusterId: oc
    .route({
      method: 'GET',
      path: '/galaxy_clusters/view/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Get galaxy cluster by ID',
      successDescription: 'Extended galaxy cluster by ID response',
    })
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(type({ 'GalaxyCluster?': ExtendedGalaxyClusterSchema })),
  postGalaxyClustersPublishGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/publish/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Publish galaxy cluster',
      successDescription: 'Publish galaxy cluster response',
    })
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(type({ 'message?': 'string' })),
  postGalaxyClustersUnpublishGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/unpublish/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Unpublish galaxy cluster',
      successDescription: 'Unpublish galaxy cluster response',
    })
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postGalaxyClustersDeleteGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/delete/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Delete galaxy cluster',
      successDescription: 'Delete galaxy cluster response',
    })
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postGalaxyClustersRestoreGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/restore/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Restore galaxy cluster',
      successDescription: 'Restore galaxy cluster response',
    })
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postUsersInitiatePasswordResetUserIdFirstTimeReset: oc
    .route({
      method: 'POST',
      path: '/users/initiatePasswordReset/{userId}/{firstTimeReset}',
      tags: ['Users'],
      summary: 'Reset user password',
      successDescription: 'Reset user password response',
    })
    .input(type({ userId: UserIdSchema, firstTimeReset: type("'0' | '1'") }))
    .output(type({ 'saved?': 'boolean', 'success?': 'string' })),
  postAdminUsersAdd: oc
    .route({
      method: 'POST',
      path: '/admin/users/add',
      tags: ['Users'],
      summary: 'Add user',
      successDescription: 'User response',
    })
    .input(UserNoIdSchema)
    .output(UserSchema),
  putAdminUsersEditUserId: oc
    .route({
      method: 'PUT',
      path: '/admin/users/edit/{userId}',
      tags: ['Users'],
      summary: 'Edit user',
      successDescription: 'User response',
    })
    .input(type({ userId: UserIdSchema }))
    .output(UserSchema),
  deleteAdminUsersDeleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/delete/{userId}',
      tags: ['Users'],
      summary: 'Delete user',
      successDescription: 'Delete user response',
    })
    .input(type({ userId: UserIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getAdminUsers: oc
    .route({
      method: 'GET',
      path: '/admin/users',
      tags: ['Users'],
      summary: 'Get users',
      successDescription: 'User list response',
    })
    .output(UserListSchema),
  getAdminUsersViewUserId: oc
    .route({
      method: 'GET',
      path: '/admin/users/view/{userId}',
      tags: ['Users'],
      summary: 'Get user by ID',
      successDescription: 'Extended user response',
    })
    .input(type({ userId: UserIdSchema }))
    .output(ExtendedUserSchema),
  deleteUsersTotpDeleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/totp_delete/{userId}',
      tags: ['Users'],
      summary: 'Delete user TOTP',
      successDescription: 'Delete user TOTP response',
    })
    .input(type({ userId: UserIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': 'string',
      }),
    ),
  postAdminOrganisationsAdd: oc
    .route({
      method: 'POST',
      path: '/admin/organisations/add',
      tags: ['Organisations'],
      summary: 'Add organisation',
      successDescription: 'Organisation list response',
    })
    .input(OrganisationNoIdSchema)
    .output(OrganisationSchema),
  putAdminOrganisationsEditOrganisationId: oc
    .route({
      method: 'PUT',
      path: '/admin/organisations/edit/{organisationId}',
      tags: ['Organisations'],
      summary: 'Edit organisation',
      successDescription: 'Organisation list response',
    })
    .input(
      type({
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
        'name?': OrganisationNameSchema,
        'type?': OrganisationTypeSchema,
        'nationality?': type('string | null'),
        'sector?': type('string | null'),
        'contacts?': type('string | null'),
        'description?': type('string | null'),
        'local?': type('boolean | null'),
        'uuid?': type('string.uuid | null'),
        'restricted_to_domain?': type(
          type(
            type(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).array(),
        ).or('null'),
      }),
    )
    .output(OrganisationSchema),
  deleteAdminOrganisationsDeleteOrganisationId: oc
    .route({
      method: 'DELETE',
      path: '/admin/organisations/delete/{organisationId}',
      tags: ['Organisations'],
      summary: 'Delete organisation',
      successDescription: 'Delete organisation response',
    })
    .input(type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postAdminLogs: oc
    .route({
      method: 'POST',
      path: '/admin/logs',
      tags: ['Logs'],
      summary: 'Get instance logs',
      successDescription: 'Get logs response',
    })
    .input(
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': LogIdSchema,
        'title?': LogTitleSchema,
        'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
        'model?': ModelNameSchema,
        'model_id?': ModelIdSchema,
        'action?': LogActionTypeSchema,
        'user_id?': UserIdSchema,
        'change?': type('string').describe('Text search for log change property'),
        'email?': 'string.email',
        'org?': type('string').describe('Text search for log organisation name property'),
        'description?': type('string').describe('Text search for log change property'),
        'ip?': type('string').describe('Text search for log ip property'),
      }),
    )
    .output(type(type({ 'Log?': LogSchema })).array()),
  getOrganisations: oc
    .route({
      method: 'GET',
      path: '/organisations',
      tags: ['Organisations'],
      summary: 'Get organisations',
      successDescription: 'Organisation list response',
    })
    .output(OrganisationListSchema),
  getOrganisationsViewOrganisationId: oc
    .route({
      method: 'GET',
      path: '/organisations/view/{organisationId}',
      tags: ['Organisations'],
      summary: 'Get organisation by ID',
      successDescription: 'Organisation list response',
    })
    .input(type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) }))
    .output(OrganisationSchema),
  postServersAdd: oc
    .route({
      method: 'POST',
      path: '/servers/add',
      tags: ['Servers'],
      summary: 'Add server',
      successDescription: 'Server response',
    })
    .input(ServerNoIdSchema)
    .output(type({ 'Server?': ServerSchema })),
  putServersEditServerId: oc
    .route({
      method: 'PUT',
      path: '/servers/edit/{serverId}',
      tags: ['Servers'],
      summary: 'Edit server',
      successDescription: 'Server response',
    })
    .input(type({ serverId: type(ServerIdSchema).or(UUIDSchema) }))
    .output(type({ 'Server?': ServerSchema })),
  postServersDeleteServerId: oc
    .route({
      method: 'POST',
      path: '/servers/delete/{serverId}',
      tags: ['Servers'],
      summary: 'Delete server',
      successDescription: 'Delete server response',
    })
    .input(type({ serverId: type(ServerIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getServers: oc
    .route({
      method: 'GET',
      path: '/servers',
      tags: ['Servers'],
      summary: 'Get servers',
      successDescription: 'Server list response',
    })
    .output(ServerListSchema),
  getServersPullServerIdPullTechnique: oc
    .route({
      method: 'GET',
      path: '/servers/pull/{serverId}/{pullTechnique}',
      tags: ['Servers'],
      summary: 'Pull server',
      successDescription: 'Pull server response',
    })
    .input(
      type({
        serverId: type(ServerIdSchema).or(UUIDSchema),
        pullTechnique: type("'full' | 'incremental' | 'pull_relevant_clusters'"),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getServersPushServerIdPushTechnique: oc
    .route({
      method: 'GET',
      path: '/servers/push/{serverId}/{pushTechnique}',
      tags: ['Servers'],
      summary: 'Push server',
      successDescription: 'Push server response',
    })
    .input(
      type({
        serverId: type(ServerIdSchema).or(UUIDSchema),
        pushTechnique: type("'full' | 'incremental'"),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getServersGetVersion: oc
    .route({
      method: 'GET',
      path: '/servers/getVersion',
      tags: ['Servers'],
      summary: 'Get current instance version',
      successDescription: 'Server version',
    })
    .output(
      type({
        'version?': 'string',
        'perm_sync?': 'boolean | null',
        'perm_sighting?': 'boolean | null',
        'perm_galaxy_editor?': 'boolean | null',
        'request_encoding?': type("'gzip' | 'br'").array(),
      }),
    ),
  getServersGetPyMISPVersion: oc
    .route({
      method: 'GET',
      path: '/servers/getPyMISPVersion',
      tags: ['Servers'],
      summary: 'Get current instance PyMISP version',
      successDescription: 'Server PyMISP version',
    })
    .output(type({ 'version?': 'string' })),
  getServersServerSettings: oc
    .route({
      method: 'GET',
      path: '/servers/serverSettings',
      tags: ['Servers'],
      summary: 'Get current instance settings and diagnostics',
      successDescription: 'Server settings and diagnostics',
    })
    .output(
      type({
        'version?': type({ 'current?': 'string', 'newest?': 'string', 'upToDate?': 'string' }),
        'phpSettings?': type({
          'max_execution_time?': PhpServerSettingSchema,
          'memory_limit?': PhpServerSettingSchema,
          'upload_max_filesize?': PhpServerSettingSchema,
          'post_max_size?': PhpServerSettingSchema,
        }),
        'gpgStatus?': 'string',
        'proxyStatus?': 'string',
        'zmqStatus?': 'number.integer',
        'stix?': type({
          'operational?': 'number.integer',
          'stix?': ServerPackageVersionSchema,
          'cybox?': ServerPackageVersionSchema,
          'mixbox?': ServerPackageVersionSchema,
          'maec?': ServerPackageVersionSchema,
          'stix2?': ServerPackageVersionSchema,
          'pymisp?': ServerPackageVersionSchema,
        }),
        'moduleStatus?': type({
          'Enrichment?': 'number.integer',
          'Import?': 'number.integer',
          'Export?': 'number.integer',
          'Cortex?': 'number.integer',
        }),
        'writeableDirs?': type({}),
        'writeableFiles?': type({}),
        'readableFiles?': type({}),
        'dbDiagnostics?': type({}),
        'dbSchemaDiagnostics?': type({
          'dataSource?': 'string',
          'actual_db_version?': type('string').and(/^\d+$/),
          'checked_table_column?': 'string[]',
          'diagnostic?': type({}),
          'diagnostic_index?': type(type({})).or(type(type({})).array()),
          'expected_db_version?': type('string').and(/^\d+$/),
          'error?': 'string',
          'update_locked?': 'boolean',
          'remaining_lock_time?': 'number',
          'update_fail_number_reached?': 'boolean',
          'indexes?': type({}),
          'columnPerTable?': type({}),
        }),
        'redisInfo?': type({}),
        'finalSettings?': type(MispSettingSchema).array(),
        'extensions?': type({ 'cli?': type({ 'phpversion?': 'string' }), 'extensions?': type({}) }),
        'workers?': type({
          'cache?': WorkersStatusSchema,
          'default?': WorkersStatusSchema,
          'email?': WorkersStatusSchema,
          'prio?': WorkersStatusSchema,
          'update?': WorkersStatusSchema,
          'scheduler?': WorkersStatusSchema,
          'proc_accessible?': 'boolean',
          'controls?': 'boolean',
        }),
      }),
    ),
  getServersGetWorkers: oc
    .route({
      method: 'GET',
      path: '/servers/getWorkers',
      tags: ['Servers'],
      summary: 'Get workers',
      successDescription: 'Stop worker response',
    })
    .output(
      type({
        'cache?': WorkersStatusSchema,
        'default?': WorkersStatusSchema,
        'email?': WorkersStatusSchema,
        'prio?': WorkersStatusSchema,
        'update?': WorkersStatusSchema,
        'scheduler?': WorkersStatusSchema,
        'proc_accessible?': 'boolean',
        'controls?': 'boolean',
      }),
    ),
  postServersStartWorkerWorkerType: oc
    .route({
      method: 'POST',
      path: '/servers/startWorker/{workerType}',
      tags: ['Servers'],
      summary: 'Start worker',
      successDescription: 'Start worker response',
    })
    .input(
      type({ workerType: type("'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'") }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersStopWorkerWorkerPid: oc
    .route({
      method: 'POST',
      path: '/servers/stopWorker/{workerPid}',
      tags: ['Servers'],
      summary: 'Stop worker',
      successDescription: 'Stop worker response',
    })
    .input(type({ workerPid: type('string').and(/^\d+$/) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersKillAllWorkers: oc
    .route({
      method: 'POST',
      path: '/servers/killAllWorkers',
      tags: ['Servers'],
      summary: 'Kill all workers',
      successDescription: 'Kill all workers response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersRestartWorkers: oc
    .route({
      method: 'POST',
      path: '/servers/restartWorkers',
      tags: ['Servers'],
      summary: 'Restart workers',
      successDescription: 'Restart workers response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersRestartDeadWorkers: oc
    .route({
      method: 'POST',
      path: '/servers/restartDeadWorkers',
      tags: ['Servers'],
      summary: 'Restart dead workers',
      successDescription: 'Restart dead workers response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersUpdate: oc
    .route({
      method: 'POST',
      path: '/servers/update',
      tags: ['Servers'],
      summary: 'Update server',
      successDescription: 'Update server response',
    })
    .output(type({ 'results?': type(type(UpdateServerResultItemSchema).or('string')).array() })),
  postServersUpdateJSON: oc
    .route({
      method: 'POST',
      path: '/servers/updateJSON',
      tags: ['Servers'],
      summary:
        'Update server JSON libraries (galaxies, taxonomies, object templates, object relationships, noticelists, warninglists). For async updates, use the /servers/updateJSON/async:1 endpoint instead.',
      successDescription:
        'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
    })
    .output(
      type(
        type({
          'Galaxy?': type(type({})).or('null'),
          'Noticelist?': type(type({})).or('null'),
          'Warninglist?': type(type({})).or('null'),
          'Taxonomy?': type(type({})).or('null'),
          'ObjectTemplate?': type(type({})).or('null'),
          'ObjectRelationship?': type(type({})).or('null'),
        }),
      ).or(type({ 'message?': 'string' })),
    ),
  postServersCache: oc
    .route({
      method: 'POST',
      path: '/servers/cache',
      tags: ['Servers'],
      summary: 'Cache server',
      successDescription: 'Cache server response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersCreateSync: oc
    .route({
      method: 'POST',
      path: '/servers/createSync',
      tags: ['Servers'],
      summary: 'Create sync',
      successDescription: 'Create server sync',
    })
    .output(
      type({
        'Server?': type({
          'url?': 'string',
          'uuid?': UUIDSchema,
          'authkey?': AuthKeyRawSchema,
          'Organisation?': type({ 'name?': OrganisationNameSchema, 'uuid?': UUIDSchema }),
        }),
      }),
    ),
  getServersGetInstanceUUID: oc
    .route({
      method: 'GET',
      path: '/servers/getInstanceUUID',
      tags: ['Servers'],
      summary: 'Get instance UUID',
      successDescription: 'Get instance UUID response',
    })
    .output(type({ 'uuid?': UUIDSchema })),
  getServersGetSettingSettingName: oc
    .route({
      method: 'GET',
      path: '/servers/getSetting/{settingName}',
      tags: ['Servers'],
      summary: 'Get server setting by name',
      successDescription: 'Get setting response',
    })
    .input(type({ settingName: type('string') }))
    .output(MispSettingSchema),
  postServersServerSettingsEditSettingName: oc
    .route({
      method: 'POST',
      path: '/servers/serverSettingsEdit/{settingName}',
      tags: ['Servers'],
      summary: 'Edit server setting',
      successDescription: 'Edit setting response',
    })
    .input(
      type({
        settingName: type('string'),
        'value?': type(type(type('string').or('boolean')).or('number')).or(type({})),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postServersImport: oc
    .route({
      method: 'POST',
      path: '/servers/import',
      tags: ['Servers'],
      summary: 'Import server',
      successDescription: 'Server response',
    })
    .input(
      type({
        'name?': ServerNameSchema,
        'url?': 'string',
        'uuid?': UUIDSchema,
        'authkey?': AuthKeyRawSchema,
        'Organisation?': type({ 'name?': OrganisationNameSchema }),
      }),
    )
    .output(type({ 'Server?': ServerSchema })),
  postSharingGroupsAdd: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/add',
      tags: ['Sharing Groups'],
      summary: 'Add a sharing group',
      successDescription: 'Get sharing group response',
    })
    .input(SharingGroupNoIdSchema)
    .output(
      type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    ),
  postSharingGroupsEditSharingGroupId: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/edit/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Edit a sharing group',
      successDescription: 'Get sharing group response',
    })
    .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    ),
  deleteSharingGroupsDeleteSharingGroupId: oc
    .route({
      method: 'DELETE',
      path: '/sharing_groups/delete/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Delete a sharing group',
      successDescription: 'Delete sharing group response',
    })
    .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getSharingGroups: oc
    .route({
      method: 'GET',
      path: '/sharing_groups',
      tags: ['Sharing Groups'],
      summary: 'Get a list of sharing groups',
      successDescription: 'Get sharing groups response',
    })
    .output(type({ 'response?': type(SharingGroupListItemSchema).array() })),
  getSharingGroupsViewSharingGroupId: oc
    .route({
      method: 'GET',
      path: '/sharing_groups/view/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Get a sharing group by ID',
      successDescription: 'Get sharing group response',
    })
    .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    ),
  postSharingGroupsAddOrgSharingGroupIdOrganisationId: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/addOrg/{sharingGroupId}/{organisationId}',
      tags: ['Sharing Groups'],
      summary: 'Add an organisation to a sharing group',
      successDescription: 'Add organisation to a sharing group response',
    })
    .input(
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postSharingGroupsRemoveOrgSharingGroupIdOrganisationId: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/removeOrg/{sharingGroupId}/{organisationId}',
      tags: ['Sharing Groups'],
      summary: 'Remove an organisation from a sharing group',
      successDescription: 'Remove organisation from a sharing group response',
    })
    .input(
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postSharingGroupsAddServerSharingGroupIdServerId: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/addServer/{sharingGroupId}/{serverId}',
      tags: ['Sharing Groups'],
      summary: 'Add a server to a sharing group',
      successDescription: 'Add server to a sharing group response',
    })
    .input(
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        serverId: type(ServerIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postSharingGroupsRemoveServerSharingGroupServerIdServerId: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/removeServer/{sharingGroupServerId}/{serverId}',
      tags: ['Sharing Groups'],
      summary: 'Remove a server from a sharing group',
      successDescription: 'Remove server from a sharing group response',
    })
    .input(
      type({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: type(ServerIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postSharingGroupBlueprintsAdd: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/add',
      tags: ['Sharing Group Blueprints'],
      summary: 'Add a sharing group blueprint',
      successDescription: 'Sharing group blueprint response',
    })
    .input(SharingGroupBlueprintAddSchema)
    .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: oc
    .route({
      method: 'DELETE',
      path: '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Delete a sharing group blueprint',
      successDescription: 'Response when sharing group blueprint was deleted successfully',
    })
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postSharingGroupBlueprintsDetachSharingGroupBlueprintId: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/detach/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Detach the sharing group from a sharing group blueprint',
      successDescription: 'Response when sharing group was detached from a blueprint successfully',
    })
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postSharingGroupBlueprintsEditSharingGroupBlueprintId: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/edit/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Edit a sharing group blueprint',
      successDescription: 'Sharing group blueprint response',
    })
    .input(
      type({
        sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema),
        'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema,
      }),
    )
    .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Execute a sharing group blueprint, regenerating the sharing group',
      successDescription: 'Response when sharing group blueprint was executed successfully',
    })
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getSharingGroupBlueprintsIndex: oc
    .route({
      method: 'GET',
      path: '/sharing_group_blueprints/index',
      tags: ['Sharing Group Blueprints'],
      summary: 'View the list of sharing group blueprints',
      successDescription: 'Sharing group blueprint index response',
    })
    .output(type(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })).array()),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: oc
    .route({
      method: 'GET',
      path: '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'View a sharing group blueprint',
      successDescription: 'Sharing group blueprint response',
    })
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })),
  getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId: oc
    .route({
      method: 'GET',
      path: '/sharing_group_blueprints/viewOrgs/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: "View a sharing group blueprint's organisation filter result",
      description:
        'View the list of organisations that would become part of the sharing group, on execution of the blueprint. This allows you to check the results of the currently set filters in a blueprint.',
      successDescription: 'Sharing group blueprint viewOrgs response',
    })
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type(
        type({
          'Organisation?': type({
            'id?': OrganisationIdSchema,
            'uuid?': UUIDSchema,
            'name?': 'string',
            'sector?': 'string',
            'type?': 'string',
            'nationality?': 'string',
          }),
        }),
      ).array(),
    ),
  getFeeds: oc
    .route({
      method: 'GET',
      path: '/feeds',
      tags: ['Feeds'],
      summary: 'Get a list of feeds',
      successDescription: 'Get feeds response',
    })
    .output(type(type({ 'Feed?': FeedSchema })).array()),
  getFeedsViewFeedId: oc
    .route({
      method: 'GET',
      path: '/feeds/view/{feedId}',
      tags: ['Feeds'],
      summary: 'Get a feed by ID',
      successDescription: 'Get feed response',
    })
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'Feed?': FeedSchema })),
  postFeedsAdd: oc
    .route({
      method: 'POST',
      path: '/feeds/add',
      tags: ['Feeds'],
      summary: 'Add a feed',
      successDescription: 'Get feed response',
    })
    .input(
      type({
        'name?': FeedNameSchema,
        'provider?': FeedProviderSchema,
        'url?': FeedUrlSchema,
        'rules?': FeedRulesSchema,
        'enabled?': FeedEnabledFlagSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'tag_id?': TagIdSchema,
        'source_format?': FeedSourceFormatSchema,
        'fixed_event?': FeedFixedEventSchema,
        'delta_merge?': FeedDeltaMergeFlagSchema,
        'event_id?': EventIdSchema,
        'publish?': PublishedFlagSchema,
        'override_ids?': FeedOverrideIDSFlagSchema,
        'input_source?': FeedInputSourceSchema,
        'delete_local_file?': FeedDeleteLocalFileFlagSchema,
        'lookup_visible?': FeedLookupVisibleFlagSchema,
        'headers?': FeedHeadersSchema,
        'caching_enabled?': FeedCachingEnabledFlagSchema,
        'force_to_ids?': FeedForceToIDSFlagSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    )
    .output(type({ 'Feed?': FeedSchema })),
  putFeedsEditFeedId: oc
    .route({
      method: 'PUT',
      path: '/feeds/edit/{feedId}',
      tags: ['Feeds'],
      summary: 'Edit a feed',
      successDescription: 'Get feed response',
    })
    .input(
      type({
        feedId: type(FeedIdSchema).or(UUIDSchema),
        'id?': FeedIdSchema,
        'name?': FeedNameSchema,
        'provider?': FeedProviderSchema,
        'url?': FeedUrlSchema,
        'rules?': FeedRulesSchema,
        'enabled?': FeedEnabledFlagSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'tag_id?': TagIdSchema,
        'source_format?': FeedSourceFormatSchema,
        'fixed_event?': FeedFixedEventSchema,
        'delta_merge?': FeedDeltaMergeFlagSchema,
        'event_id?': EventIdSchema,
        'publish?': PublishedFlagSchema,
        'override_ids?': FeedOverrideIDSFlagSchema,
        'input_source?': FeedInputSourceSchema,
        'delete_local_file?': FeedDeleteLocalFileFlagSchema,
        'lookup_visible?': FeedLookupVisibleFlagSchema,
        'headers?': FeedHeadersSchema,
        'caching_enabled?': FeedCachingEnabledFlagSchema,
        'force_to_ids?': FeedForceToIDSFlagSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    )
    .output(type({ 'Feed?': FeedSchema })),
  postFeedsEnableFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/enable/{feedId}',
      tags: ['Feeds'],
      summary: 'Enable feed',
      successDescription: 'Enable feed response',
    })
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
  postFeedsDisableFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/disable/{feedId}',
      tags: ['Feeds'],
      summary: 'Disable feed',
      successDescription: 'Disable feed response',
    })
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
  postFeedsCacheFeedsCacheFeedsScope: oc
    .route({
      method: 'POST',
      path: '/feeds/cacheFeeds/{cacheFeedsScope}',
      tags: ['Feeds'],
      summary: 'Cache feeds',
      successDescription: 'Cache feeds response',
    })
    .input(type({ cacheFeedsScope: type("'all' | 'csv' | 'freetext'") }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
  postFeedsFetchFromFeedFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/fetchFromFeed/{feedId}',
      tags: ['Feeds'],
      summary: 'Fetch from feed by ID',
      successDescription: 'Fetch feed response',
    })
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'result?': 'string' })),
  postFeedsFetchFromAllFeeds: oc
    .route({
      method: 'POST',
      path: '/feeds/fetchFromAllFeeds',
      tags: ['Feeds'],
      summary: 'Fetch from all feeds',
      successDescription: 'Fetch all feeds response',
    })
    .output(type({ 'result?': 'string' })),
  getWarninglists: oc
    .route({
      method: 'GET',
      path: '/warninglists',
      tags: ['Warninglists'],
      summary: 'Get a list of warninglists',
      successDescription: 'Get warninglists response',
    })
    .output(type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() })),
  postWarninglists: oc
    .route({
      method: 'POST',
      path: '/warninglists',
      tags: ['Warninglists'],
      summary: 'Search warninglists',
      successDescription: 'Get warninglists response',
    })
    .output(type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() })),
  postWarninglistsToggleEnable: oc
    .route({
      method: 'POST',
      path: '/warninglists/toggleEnable',
      tags: ['Warninglists'],
      summary: 'Enable/disable warninglists',
      successDescription: 'Toggle enable warninglists response',
    })
    .output(type({ 'saved?': 'boolean', 'success?': 'string' })),
  getWarninglistsViewWarninglistId: oc
    .route({
      method: 'GET',
      path: '/warninglists/view/{warninglistId}',
      tags: ['Warninglists'],
      summary: 'Get warninglist by ID',
      successDescription: 'Get warninglists response',
    })
    .input(type({ warninglistId: WarninglistIdSchema }))
    .output(type({ 'Warninglist?': WarninglistSchema })),
  postWarninglistsCheckValue: oc
    .route({
      method: 'POST',
      path: '/warninglists/checkValue',
      tags: ['Warninglists'],
      summary: 'Check if a list of values matches any warninglists',
      successDescription: 'List of values matching warninglists response',
    })
    .input(type('string[]'))
    .output(type({})),
  postWarninglistsUpdate: oc
    .route({
      method: 'POST',
      path: '/warninglists/update',
      tags: ['Warninglists'],
      summary: 'Update warninglists',
      successDescription: 'List of values matching warninglists response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean | null',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getNoticelists: oc
    .route({
      method: 'GET',
      path: '/noticelists',
      tags: ['Noticelists'],
      summary: 'Get a list of noticelists',
      successDescription: 'Get noticelists response',
    })
    .output(type(type({ 'Noticelist?': NoticelistSchema })).array()),
  getNoticelistsViewNoticelistId: oc
    .route({
      method: 'GET',
      path: '/noticelists/view/{noticelistId}',
      tags: ['Noticelists'],
      summary: 'Get a noticelist by ID',
      successDescription: 'Get noticelist response',
    })
    .input(type({ noticelistId: NoticelistIdSchema }))
    .output(type({ 'Noticelist?': NoticelistSchema })),
  postNoticelistsToggleEnableNoticelistId: oc
    .route({
      method: 'POST',
      path: '/noticelists/toggleEnable/{noticelistId}',
      tags: ['Noticelists'],
      summary: 'Enable/disable noticelist',
      successDescription: 'Toggle enable noticelist response',
    })
    .input(type({ noticelistId: NoticelistIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postNoticelistsUpdate: oc
    .route({
      method: 'POST',
      path: '/noticelists/update',
      tags: ['Noticelists'],
      summary: 'Update noticelists',
      successDescription: 'Toggle enable noticelist response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postObjectsRestsearch: oc
    .route({
      method: 'POST',
      path: '/objects/restsearch',
      tags: ['Objects'],
      summary: '[restSearch] Get a filtered and paginated list of objects',
      description: '**This is the recommended endpoint for searching objects.**\n',
      successDescription: 'Rest search objects response',
    })
    .input(ObjectRestSearchFilterSchema)
    .output(type({ 'response?': type(ObjectRestSearchListSchema).array() })),
  postObjectsAddEventIdObjectTemplateId: oc
    .route({
      method: 'POST',
      path: '/objects/add/{eventId}/{objectTemplateId}',
      tags: ['Objects'],
      summary: 'Add an object to an event',
      successDescription: 'Object response',
    })
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        objectTemplateId: type(ObjectTemplateIdSchema).or(UUIDSchema),
        'Attribute?': type(
          type({
            'category?': AttributeCategorySchema,
            'value?': AttributeValueSchema,
            'to_ids?': ToIDSSchema,
            'disable_correlation?': DisableCorrelationFlagSchema,
            'distribution?': DistributionLevelIdSchema,
            'comment?': AttributeCommentSchema,
            'object_relation?': ObjectRelationSchema,
          }),
        ).array(),
      }),
    )
    .output(type({ 'Object?': ObjectSchema })),
  getObjectsViewObjectId: oc
    .route({
      method: 'GET',
      path: '/objects/view/{objectId}',
      tags: ['Objects'],
      summary: 'Get object by ID',
      successDescription: 'Extended object response',
    })
    .input(type({ objectId: type(ObjectIdSchema).or(UUIDSchema) }))
    .output(type({ 'Object?': ExtendedObjectSchema })),
  deleteObjectsDeleteObjectIdHardDelete: oc
    .route({
      method: 'DELETE',
      path: '/objects/delete/{objectId}/{hardDelete}',
      tags: ['Objects'],
      summary: 'Delete object',
      successDescription: 'Delete object response',
    })
    .input(type({ objectId: type(ObjectIdSchema).or(UUIDSchema), hardDelete: type("'0' | '1'") }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getSightingsIndexEventId: oc
    .route({
      method: 'GET',
      path: '/sightings/index/{eventId}',
      tags: ['Sightings'],
      summary: 'Get sightings by event ID',
      successDescription: 'Get sightings response',
    })
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(type(SightingSchema).array()),
  postSightingsAdd: oc
    .route({
      method: 'POST',
      path: '/sightings/add',
      tags: ['Sightings'],
      summary: 'Add sightings of a list of values',
      successDescription: 'Add sighting response',
    })
    .input(
      type({
        'values?': type(AttributeValueSchema).array(),
        'timestamp?': NullableTimestampSchema,
        'filters?': AttributeRestSearchFilterSchema,
      }),
    )
    .output(SightingSchema),
  postSightingsAddAttributeId: oc
    .route({
      method: 'POST',
      path: '/sightings/add/{attributeId}',
      tags: ['Sightings'],
      summary: 'Add sighting of an attribute',
      successDescription: 'Add sighting response',
    })
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(SightingSchema),
  postSightingsDeleteSightingId: oc
    .route({
      method: 'POST',
      path: '/sightings/delete/{sightingId}',
      tags: ['Sightings'],
      summary: 'Delete sighting',
      successDescription: 'Delete sighting response',
    })
    .input(type({ sightingId: SightingIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Get tags',
      successDescription: 'Tag list response',
    })
    .output(type({ 'Tag?': TagListSchema })),
  getTagsViewTagId: oc
    .route({
      method: 'GET',
      path: '/tags/view/{tagId}',
      tags: ['Tags'],
      summary: 'Get tag by ID',
      successDescription: 'Tag response',
    })
    .input(type({ tagId: TagIdSchema }))
    .output(TagSchema),
  postTagsAdd: oc
    .route({
      method: 'POST',
      path: '/tags/add',
      tags: ['Tags'],
      summary: 'Add tag',
      successDescription: 'Tag response',
    })
    .input(TagNoIdSchema)
    .output(TagSchema),
  postTagsDeleteTagId: oc
    .route({
      method: 'POST',
      path: '/tags/delete/{tagId}',
      tags: ['Tags'],
      summary: 'Delete tag',
      successDescription: 'Delete tag response',
    })
    .input(type({ tagId: TagIdSchema }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' })),
  postTagsEditTagId: oc
    .route({
      method: 'POST',
      path: '/tags/edit/{tagId}',
      tags: ['Tags'],
      summary: 'Edit tag',
      successDescription: 'Tag response',
    })
    .input(
      type({
        tagId: TagIdSchema,
        'name?': TagNameSchema,
        'colour?': TagColourSchema,
        'exportable?': IsExportableSchema,
        'org_id?': OrganisationIdSchema,
        'user_id?': UserIdSchema,
        'hide_tag?': HideTagFlagSchema,
        'numerical_value?': TagNumericalValueSchema,
        'is_galaxy?': IsGalaxySchema,
        'is_custom_galaxy?': IsCustomGalaxySchema,
        'inherited?': IsInheritedSchema,
      }),
    )
    .output(type({ 'Tag?': TagSchema })),
  getTagsSearchTagSearchTerm: oc
    .route({
      method: 'GET',
      path: '/tags/search/{tagSearchTerm}',
      tags: ['Tags'],
      summary: 'Search tag',
      successDescription: 'Search tag response',
    })
    .input(type({ tagSearchTerm: type('string') }))
    .output(type(ExtendedTagSchema).array()),
  getAuthKeys: oc
    .route({
      method: 'GET',
      path: '/auth_keys',
      tags: ['AuthKeys'],
      summary: 'Get auth keys',
      successDescription: 'Get auth keys response',
    })
    .output(
      type(
        type({
          'AuthKey?': AuthKeySchema,
          'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
        }),
      ).array(),
    ),
  postAuthKeys: oc
    .route({
      method: 'POST',
      path: '/auth_keys',
      tags: ['AuthKeys'],
      summary: 'Search auth keys',
      successDescription: 'Get auth keys response',
    })
    .input(
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': AuthKeyIdSchema,
        'uuid?': UUIDSchema,
        'authkey_start?': type('string').describe(
          'Search term matching the first 4 characters of the authkey',
        ),
        'authkey_end?': type('string').describe(
          'Search term matching the last 4 characters of the authkey',
        ),
        'created?': DateRestSearchFilterSchema,
        'expiration?': DateRestSearchFilterSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type('string').describe('Stringified JSON array of the IP addresses.'),
        'last_used?': DateRestSearchFilterSchema,
      }),
    )
    .output(
      type(
        type({
          'AuthKey?': AuthKeySchema,
          'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
        }),
      ).array(),
    ),
  postAuthKeysAddUserId: oc
    .route({
      method: 'POST',
      path: '/auth_keys/add/{userId}',
      tags: ['AuthKeys'],
      summary: 'Add auth keys',
      successDescription: 'Auth key response',
    })
    .input(
      type({
        userId: UserIdSchema,
        'uuid?': UUIDSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': type('string'),
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    )
    .output(type({ 'AuthKey?': AuthKeySchema })),
  getAuthKeysViewAuthKeyId: oc
    .route({
      method: 'GET',
      path: '/auth_keys/view/{authKeyId}',
      tags: ['AuthKeys'],
      summary: 'View auth key',
      successDescription: 'Auth key response',
    })
    .input(type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({
          'id?': UserIdSchema,
          'org_id?': type(OrganisationIdSchema).or('null'),
          'email?': 'string.email | null',
        }),
      }),
    ),
  postAuthKeysEditAuthKeyId: oc
    .route({
      method: 'POST',
      path: '/auth_keys/edit/{authKeyId}',
      tags: ['AuthKeys'],
      summary: 'Edit auth key',
      successDescription: 'Auth key response',
    })
    .input(
      type({
        authKeyId: type(AuthKeyIdSchema).or(UUIDSchema),
        'read_only?': IsReadOnlySchema,
        'comment?': type('string'),
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    )
    .output(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({
          'id?': UserIdSchema,
          'org_id?': type(OrganisationIdSchema).or('null'),
          'email?': 'string.email | null',
        }),
      }),
    ),
  deleteAuthKeysDeleteAuthKeyId: oc
    .route({
      method: 'DELETE',
      path: '/auth_keys/delete/{authKeyId}',
      tags: ['AuthKeys'],
      summary: 'Delete auth key',
      successDescription: 'Delete auth key response',
    })
    .input(type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getUserSettings: oc
    .route({
      method: 'GET',
      path: '/user_settings',
      tags: ['UserSettings'],
      summary: 'Get user settings',
      successDescription: 'Get user settings response',
    })
    .output(type(type({ 'UserSetting?': UserSettingSchema })).array()),
  postUserSettings: oc
    .route({
      method: 'POST',
      path: '/user_settings',
      tags: ['UserSettings'],
      summary: 'Search user settings',
      successDescription: 'Get user settings response',
    })
    .input(
      type({
        'id?': UserSettingIdSchema,
        'setting?': UserSettingNameSchema,
        'user_id?': UserIdSchema,
      }),
    )
    .output(type(type({ 'UserSetting?': UserSettingSchema })).array()),
  getUserSettingsViewUserSettingId: oc
    .route({
      method: 'GET',
      path: '/user_settings/view/{userSettingId}',
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      successDescription: 'Get user setting response',
    })
    .input(type({ userSettingId: UserSettingIdSchema }))
    .output(type({ 'UserSetting?': UserSettingSchema })),
  postUserSettingsSetSettingUserIdUserSettingName: oc
    .route({
      method: 'POST',
      path: '/user_settings/setSetting/{userId}/{userSettingName}',
      tags: ['UserSettings'],
      summary: 'Set user setting',
      successDescription: 'Get user setting response',
    })
    .input(type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(type({ 'UserSetting?': UserSettingSchema })),
  getUserSettingsGetSettingUserIdUserSettingName: oc
    .route({
      method: 'GET',
      path: '/user_settings/getSetting/{userId}/{userSettingName}',
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      successDescription: 'Get user setting response',
    })
    .input(type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(type({ 'UserSetting?': UserSettingSchema })),
  deleteUserSettingsDeleteUserSettingId: oc
    .route({
      method: 'DELETE',
      path: '/user_settings/delete/{userSettingId}',
      tags: ['UserSettings'],
      summary: 'Delete user setting by id',
      successDescription: 'Delete user setting response',
    })
    .input(type({ userSettingId: UserSettingIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getTaxonomies: oc
    .route({
      method: 'GET',
      path: '/taxonomies',
      tags: ['Taxonomies'],
      summary: 'Get taxonomies',
      successDescription: 'Get taxonomies response',
    })
    .output(
      type(
        type({
          'Taxonomy?': TaxonomySchema,
          'total_count?': type('number.integer').describe(
            'Amount of related tags to this taxonomy.',
          ),
          'current_count?': type('number.integer').describe(
            'Amount of active related tags to this taxonomy.',
          ),
        }),
      ).array(),
    ),
  getTaxonomiesViewTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/view/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Get a taxonomy by ID',
      successDescription: 'Get taxonomy response',
    })
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(TaxonomyEntrySchema).array() })),
  postTaxonomiesEnableTaxonomyId: oc
    .route({
      method: 'POST',
      path: '/taxonomies/enable/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Enable taxonomy',
      successDescription: 'Enable taxonomy response',
    })
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postTaxonomiesDisableTaxonomyId: oc
    .route({
      method: 'POST',
      path: '/taxonomies/disable/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Disable taxonomy',
      successDescription: 'Disable taxonomy response',
    })
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  postTaxonomiesUpdate: oc
    .route({
      method: 'POST',
      path: '/taxonomies/update',
      tags: ['Taxonomies'],
      summary: 'Update taxonomies',
      successDescription: 'Update taxonomies response',
    })
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    ),
  getTaxonomiesTaxonomyTagsTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/taxonomy_tags/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Get a taxonomy extended with tags used in events and attributes.',
      successDescription: 'Get taxonomy tags response',
    })
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(ExtendedTaxonomyEntrySchema).array() }),
    ),
  getTaxonomiesExportTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/export/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Export taxonomy.',
      successDescription: 'Export taxonomy response',
    })
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({
        'namespace?': TaxonomyNamespaceSchema,
        'description?': TaxonomyDescriptionSchema,
        'version?': 'number.integer',
        'exclusive?': 'boolean',
        'predicates?': type(TaxonomyPredicateExportSchema).array(),
        'values?': type(TaxonomyValueExportSchema).array(),
      }),
    ),
}
