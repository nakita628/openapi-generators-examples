import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    )
    .output(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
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
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: oc
    .route({
      method: 'DELETE',
      path: '/analystData/delete/{analystType}/{analystDataID}',
      tags: ['Analyst Data'],
      summary: 'Delete Analyst data',
      successDescription: 'Delete analyst data response',
    })
    .input(
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.metadata({ examples: ['Analyst Note deleted.'] })),
        }),
      ),
    ),
  getAnalystDataIndexAnalystType: oc
    .route({
      method: 'GET',
      path: '/analystData/index/{analystType}',
      tags: ['Analyst Data'],
      summary: 'List Analyst data',
      successDescription: 'A list of Analyst Data',
    })
    .input(v.object({ analystType: AnalystDataTypeSchema }))
    .output(v.array(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))),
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
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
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
      v.partial(
        v.object({ orgc_name: v.union([OrganisationNameSchema, v.array(OrganisationNameSchema)]) }),
      ),
    )
    .output(v.union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema])),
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
    .output(
      v.partial(
        v.object({ response: v.partial(v.object({ Attribute: AttributeRestSearchListSchema })) }),
      ),
    ),
  postAttributesAddEventId: oc
    .route({
      method: 'POST',
      path: '/attributes/add/{eventId}',
      tags: ['Attributes'],
      summary: 'Add an attribute',
      successDescription: 'An attribute',
    })
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        event_id: v.optional(EventIdSchema),
        object_id: v.optional(ObjectIdSchema),
        object_relation: v.optional(NullableObjectRelationSchema),
        category: v.optional(AttributeCategorySchema),
        type: v.optional(AttributeTypeSchema),
        value: v.optional(AttributeValueSchema),
        to_ids: v.optional(ToIDSSchema),
        uuid: v.optional(UUIDSchema),
        timestamp: v.optional(NullableTimestampSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
        comment: v.optional(AttributeCommentSchema),
        deleted: v.optional(SoftDeletedFlagSchema),
        disable_correlation: v.optional(DisableCorrelationFlagSchema),
        first_seen: v.optional(
          v.union([
            NullableMicroTimestampSchema,
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
        last_seen: v.optional(
          v.union([
            NullableMicroTimestampSchema,
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
        Tag: v.optional(v.array(TagSchema)),
        Galaxy: v.optional(v.array(GalaxySchema)),
      }),
    )
    .output(v.partial(v.object({ Attribute: AttributeSchema }))),
  putAttributesEditAttributeId: oc
    .route({
      method: 'PUT',
      path: '/attributes/edit/{attributeId}',
      tags: ['Attributes'],
      summary: 'Edit an attribute',
      successDescription: 'An attribute',
    })
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Attribute: AttributeSchema }))),
  deleteAttributesDeleteAttributeId: oc
    .route({
      method: 'DELETE',
      path: '/attributes/delete/{attributeId}',
      tags: ['Attributes'],
      summary: 'Delete an attribute',
      successDescription: 'Delete attribute response',
    })
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Attribute deleted.'] })) }),
      ),
    ),
  postAttributesRestoreAttributeId: oc
    .route({
      method: 'POST',
      path: '/attributes/restore/{attributeId}',
      tags: ['Attributes'],
      summary: 'Restore an attribute',
      successDescription: 'An attribute',
    })
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Attribute: AttributeSchema }))),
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
      v.object({
        attributeId: v.string(),
        tagId: v.string(),
        local: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        attribute: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute ID when path param id is not set'),
            v.metadata({ examples: ['12'] }),
          ),
        ),
        attribute_ids: v.optional(
          v.pipe(
            v.string(),
            v.description("JSON encoded array of attribute IDs when id is 'selected'"),
            v.metadata({ examples: ['["1","2"]'] }),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
            ),
            v.metadata({ examples: ['["tag","1","collection_1"]'] }),
          ),
        ),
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
    ),
  postAttributesRemoveTagAttributeIdTagId: oc
    .route({
      method: 'POST',
      path: '/attributes/removeTag/{attributeId}/{tagId}',
      tags: ['Attributes'],
      summary: 'Remove a tag from an attribute',
      successDescription: 'Remove attribute tag response',
    })
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }))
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
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Attribute: AttributeSchema }))),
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
    .input(
      v.object({ base64Value: v.pipe(v.string(), v.metadata({ examples: ['MTkyLjE2OC4xLjE='] })) }),
    )
    .output(v.array(AttributeSchema)),
  getAttributesAttributeStatisticsContextPercentage: oc
    .route({
      method: 'GET',
      path: '/attributes/attributeStatistics/{context}/{percentage}',
      tags: ['Attributes'],
      summary: 'Get the count of attributes per category',
      successDescription: 'Attribute statistics response',
    })
    .input(
      v.object({
        context: v.optional(v.picklist(['type', 'category']), 'type'),
        percentage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        attributeId: v.union([AttributeIdSchema, UUIDSchema]),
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
            v.description('Present and `true` if the attribute was successfully enriched.'),
          ),
          success: v.pipe(v.boolean(), v.description('Status message of the operation.')),
          name: v.pipe(v.string(), v.metadata({ examples: ['Job queued (job ID: 1).'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Job queued (job ID: 1).'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/attributes/enrich/1'] })),
        }),
      ),
    ),
  postCollectionsAdd: oc
    .route({
      method: 'POST',
      path: '/collections/add',
      tags: ['Collections'],
      summary: 'Add a collection',
      successDescription: 'A collection',
    })
    .input(v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]))
    .output(v.partial(v.object({ Collection: CollectionAddEditSchema }))),
  postCollectionsEditCollectionId: oc
    .route({
      method: 'POST',
      path: '/collections/edit/{collectionId}',
      tags: ['Collections'],
      summary: 'Edit a collection',
      successDescription: 'A collection',
    })
    .input(
      v.object({
        collectionId: v.union([CollectionIdSchema, UUIDSchema]),
        type: v.optional(CollectionTypeSchema),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign Collection'] }),
          ),
        ),
        description: v.optional(CollectionDescriptionSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
      }),
    )
    .output(v.partial(v.object({ Collection: CollectionAddEditSchema }))),
  deleteCollectionsDeleteCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/collections/delete/{collectionId}',
      tags: ['Collections'],
      summary: 'Delete a collection',
      successDescription: 'Delete collection response',
    })
    .input(v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/collections/delete/1'] })),
          id: ModelIdSchema,
        }),
      ),
    ),
  getCollectionsViewCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/view/{collectionId}',
      tags: ['Collections'],
      summary: 'View a collection by ID',
      successDescription: 'A collection',
    })
    .input(v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Collection: CollectionFullSchema }))),
  postCollectionsIndexFilter: oc
    .route({
      method: 'POST',
      path: '/collections/index/{filter}',
      tags: ['Collections'],
      summary: 'Get a list of collections with optional filtering',
      successDescription: 'A list of collections',
    })
    .input(
      v.object({
        filter: v.picklist(['my_collections', 'org_collections']),
        'Collection.uuid': v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.metadata({ examples: ['c99506a6-%'] })),
        ),
        'Collection.type': v.optional(v.pipe(v.string(), v.metadata({ examples: ['campaign%'] }))),
        'Collection.name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign%'] }),
          ),
        ),
      }),
    )
    .output(v.array(v.partial(v.object({ Collection: CollectionFullNoElementsSchema })))),
  getEventReportsViewEventReportId: oc
    .route({
      method: 'GET',
      path: '/eventReports/view/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Get event report by ID',
      successDescription: 'An Event Report',
    })
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ EventReport: EventReportSchema }))),
  postEventReportsAddEventId: oc
    .route({
      method: 'POST',
      path: '/eventReports/add/{eventId}',
      tags: ['Event Report'],
      summary: 'Add Event Report',
      successDescription: 'An Event Report',
    })
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        uuid: v.optional(UUIDSchema),
        event_id: v.optional(EventIdSchema),
        name: v.optional(EventReportNameSchema),
        content: v.optional(EventReportValueSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
        timestamp: v.optional(NullableTimestampSchema),
        deleted: v.optional(SoftDeletedFlagSchema),
      }),
    )
    .output(v.partial(v.object({ EventReport: EventReportSchema }))),
  postEventReportsEditEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/edit/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Edit Event Report',
      successDescription: 'An Event Report',
    })
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ EventReport: EventReportSchema }))),
  postEventReportsDeleteEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/delete/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Delete Event Report',
      successDescription: 'Delete event report response',
    })
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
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
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not deleted.'] }),
          ),
        }),
      ),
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
      v.object({
        eventReportId: v.union([EventReportIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    )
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
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 soft deleted.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/delete/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not deleted.'] }),
          ),
        }),
      ),
    ),
  postEventReportsRestoreEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/restore/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Restore Event Report',
      successDescription: 'Restore Event Report response',
    })
    .input(v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) }))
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
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report 1 restored.'] })),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/restore/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({ examples: ['Event Report was not restored.'] }),
          ),
        }),
      ),
    ),
  getEventReportsIndex: oc
    .route({
      method: 'GET',
      path: '/eventReports/index',
      tags: ['Event Report'],
      summary: 'Get event reports',
      successDescription: 'Get a list of Event Report',
    })
    .output(v.array(v.partial(v.object({ EventReport: EventReportSchema })))),
  postEventReportsImportReportFromUrlEventId: oc
    .route({
      method: 'POST',
      path: '/eventReports/importReportFromUrl/{eventId}',
      tags: ['Event Report'],
      summary: 'Import Report From URL',
      successDescription: 'Import from URL Event Report response',
    })
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://domain.example/blogpost/123.pdf'] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description(
              '`true` if the event report was successfully created, `false` if it failed',
            ),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              '`true` if the event report was successfully created, `false` if it failed',
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Event report imported'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Report downloaded and created'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/eventReport/importReportFromUrl/1'] })),
          errors: v.pipe(
            v.nullable(v.string()),
            v.description('Only present if an error occurred when deleting the event'),
            v.metadata({
              examples: [
                'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
              ],
            }),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ response: EventRestSearchListSchema }))),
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
    .output(EditedEventSchema),
  deleteEventsDeleteEventId: oc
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
    .output(ExtendedEventListSchema),
  getEventsViewEventId: oc
    .route({
      method: 'GET',
      path: '/events/view/{eventId}',
      tags: ['Events'],
      summary: 'Get event by ID',
      successDescription: 'An event with extended properties',
    })
    .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Event: ExtendedEventSchema }))),
  postEventsPublishEventId: oc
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
    ),
  postEventsUnpublishEventId: oc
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
    ),
  postEventsRemoveTagEventIdTagId: oc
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
    ),
  getGalaxies: oc
    .route({
      method: 'GET',
      path: '/galaxies',
      tags: ['Galaxies'],
      summary: 'Get galaxies',
      successDescription: 'A list of galaxies',
    })
    .output(v.array(v.partial(v.object({ Galaxy: GalaxySchema })))),
  postGalaxies: oc
    .route({
      method: 'POST',
      path: '/galaxies',
      tags: ['Galaxies'],
      summary: 'Search galaxies',
      successDescription: 'A list of galaxies',
    })
    .input(v.partial(v.object({ value: GalaxyValueSearchFilterSchema })))
    .output(v.array(v.partial(v.object({ Galaxy: GalaxySchema })))),
  getGalaxiesViewGalaxyId: oc
    .route({
      method: 'GET',
      path: '/galaxies/view/{galaxyId}',
      tags: ['Galaxies'],
      summary: 'Get galaxy by ID',
      successDescription: 'A extended galaxy response',
    })
    .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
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
      v.partial(
        v.object({
          saved: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxies were successfully updated.'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxies were successfully updated.'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/update'] })),
        }),
      ),
    ),
  deleteGalaxiesDeleteGalaxyId: oc
    .route({
      method: 'DELETE',
      path: '/galaxies/delete/{galaxyId}',
      tags: ['Galaxies'],
      summary: 'Delete a galaxy',
      successDescription: 'Delete galaxy response',
    })
    .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully removed.'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully removed.'),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/delete'] })),
        }),
      ),
    ),
  postGalaxiesImport: oc
    .route({
      method: 'POST',
      path: '/galaxies/import',
      tags: ['Galaxies'],
      summary: 'Import a galaxy cluster',
      successDescription: 'Import galaxy cluster response',
    })
    .input(v.array(ImportGalaxyClusterItemSchema))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully imported.'),
          ),
          success: v.pipe(
            v.nullable(v.boolean()),
            v.description('Present and `true` if the galaxy was successfully imported.'),
          ),
          name: v.pipe(
            v.string(),
            v.metadata({
              examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
            }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
            }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/import'] })),
        }),
      ),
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
      v.object({
        galaxyId: v.union([GalaxyIdSchema, UUIDSchema]),
        Galaxy: v.optional(
          v.partial(
            v.object({
              default: v.pipe(
                v.boolean(),
                v.description(
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                ),
              ),
              custom: v.pipe(
                v.boolean(),
                v.description(
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                ),
              ),
              distribution: v.pipe(
                v.union([DistributionLevelIdSchema, v.array(DistributionLevelIdSchema)]),
                v.description(
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                ),
              ),
              format: v.pipe(
                v.picklist(['default', 'misp-galaxy']),
                v.description(
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.union([v.array(GalaxyClusterSchema), GalaxyMispFormatSchema])),
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal: oc
    .route({
      method: 'POST',
      path: '/galaxies/attachCluster/{attachTargetId}/{attachTargetType}/local:{local}',
      tags: ['Galaxies'],
      summary: 'Attach the galaxy cluster tag a given entity',
      successDescription: 'Attach galaxy cluster response',
    })
    .input(
      v.object({
        attachTargetId: v.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: v.picklist(['event', 'attribute', 'tag_collection']),
        local: IsLocalSchema,
        Galaxy: v.optional(
          v.partial(
            v.object({
              target_id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Target galaxy cluster to attach.'),
                v.metadata({ examples: [1235] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.pipe(
            v.boolean(),
            v.description('Present and `true` if the galaxy cluster was successfully attached.'),
          ),
          success: v.pipe(
            v.string(),
            v.description('Status message of the operation.'),
            v.metadata({ examples: ['Cluster attached.'] }),
          ),
          check_publish: v.boolean(),
        }),
      ),
    ),
  postGalaxyClustersAddGalaxyId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/add/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Add galaxy cluster',
      successDescription: 'Galaxy cluster by ID response',
    })
    .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))),
  putGalaxyClustersEditGalaxyClusterId: oc
    .route({
      method: 'PUT',
      path: '/galaxy_clusters/edit/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Edit galaxy cluster',
      successDescription: 'Galaxy cluster by ID response',
    })
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))),
  getGalaxyClustersIndexGalaxyId: oc
    .route({
      method: 'GET',
      path: '/galaxy_clusters/index/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Get galaxy clusters',
      successDescription: 'Get galaxy clusters response',
    })
    .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))),
  postGalaxyClustersIndexGalaxyId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/index/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Search galaxy clusters',
      successDescription: 'Get galaxy clusters response',
    })
    .input(
      v.object({
        galaxyId: v.union([GalaxyIdSchema, UUIDSchema]),
        context: v.optional(v.picklist(['all', 'default', 'org', 'deleted'])),
        searchall: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            ),
            v.metadata({ examples: ['botnet'] }),
          ),
        ),
      }),
    )
    .output(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))),
  getGalaxyClustersViewGalaxyClusterId: oc
    .route({
      method: 'GET',
      path: '/galaxy_clusters/view/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Get galaxy cluster by ID',
      successDescription: 'Extended galaxy cluster by ID response',
    })
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ GalaxyCluster: ExtendedGalaxyClusterSchema }))),
  postGalaxyClustersPublishGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/publish/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Publish galaxy cluster',
      successDescription: 'Publish galaxy cluster response',
    })
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
            }),
          ),
        }),
      ),
    ),
  postGalaxyClustersUnpublishGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/unpublish/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Unpublish galaxy cluster',
      successDescription: 'Unpublish galaxy cluster response',
    })
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/publish/1'] })),
        }),
      ),
    ),
  postGalaxyClustersDeleteGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/delete/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Delete galaxy cluster',
      successDescription: 'Delete galaxy cluster response',
    })
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/delete/1'] })),
        }),
      ),
    ),
  postGalaxyClustersRestoreGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/restore/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Restore galaxy cluster',
      successDescription: 'Restore galaxy cluster response',
    })
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/restore/1'] })),
        }),
      ),
    ),
  postUsersInitiatePasswordResetUserIdFirstTimeReset: oc
    .route({
      method: 'POST',
      path: '/users/initiatePasswordReset/{userId}/{firstTimeReset}',
      tags: ['Users'],
      summary: 'Reset user password',
      successDescription: 'Reset user password response',
    })
    .input(v.object({ userId: UserIdSchema, firstTimeReset: v.picklist(['0', '1']) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.pipe(v.string(), v.metadata({ examples: ['New credentials sent.'] })),
        }),
      ),
    ),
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
    .input(v.object({ userId: UserIdSchema }))
    .output(UserSchema),
  deleteAdminUsersDeleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/delete/{userId}',
      tags: ['Users'],
      summary: 'Delete user',
      successDescription: 'Delete user response',
    })
    .input(v.object({ userId: UserIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/admin/users/delete/1'] })),
        }),
      ),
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
    .input(v.object({ userId: UserIdSchema }))
    .output(ExtendedUserSchema),
  deleteUsersTotpDeleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/totp_delete/{userId}',
      tags: ['Users'],
      summary: 'Delete user TOTP',
      successDescription: 'Delete user TOTP response',
    })
    .input(v.object({ userId: UserIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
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
      v.object({
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
        name: v.optional(OrganisationNameSchema),
        type: v.optional(OrganisationTypeSchema),
        nationality: v.optional(v.nullable(v.string())),
        sector: v.optional(v.nullable(v.string())),
        contacts: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        local: v.optional(v.nullable(v.boolean())),
        uuid: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        restricted_to_domain: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
        ),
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
    .input(v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/admin/organisations/delete/1'] })),
        }),
      ),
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
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: LogIdSchema,
          title: LogTitleSchema,
          created: v.union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          model: ModelNameSchema,
          model_id: ModelIdSchema,
          action: LogActionTypeSchema,
          user_id: UserIdSchema,
          change: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%name () => (ORGNAME)%'] }),
          ),
          email: v.pipe(v.string(), v.email()),
          org: v.pipe(
            v.string(),
            v.description('Text search for log organisation name property'),
            v.metadata({ examples: ['ORG_%'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%updated by User%'] }),
          ),
          ip: v.pipe(v.string(), v.description('Text search for log ip property')),
        }),
      ),
    )
    .output(v.array(v.partial(v.object({ Log: LogSchema })))),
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
    .input(v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }))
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
    .output(v.partial(v.object({ Server: ServerSchema }))),
  putServersEditServerId: oc
    .route({
      method: 'PUT',
      path: '/servers/edit/{serverId}',
      tags: ['Servers'],
      summary: 'Edit server',
      successDescription: 'Server response',
    })
    .input(v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Server: ServerSchema }))),
  postServersDeleteServerId: oc
    .route({
      method: 'POST',
      path: '/servers/delete/{serverId}',
      tags: ['Servers'],
      summary: 'Delete server',
      successDescription: 'Delete server response',
    })
    .input(v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/delete/1'] })),
        }),
      ),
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
      v.object({
        serverId: v.union([ServerIdSchema, UUIDSchema]),
        pullTechnique: v.picklist(['full', 'incremental', 'pull_relevant_clusters']),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/pull/1'] })),
        }),
      ),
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
      v.object({
        serverId: v.union([ServerIdSchema, UUIDSchema]),
        pushTechnique: v.picklist(['full', 'incremental']),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/push/1'] })),
        }),
      ),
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
      v.partial(
        v.object({
          version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })),
          perm_sync: v.nullable(v.boolean()),
          perm_sighting: v.nullable(v.boolean()),
          perm_galaxy_editor: v.nullable(v.boolean()),
          request_encoding: v.array(v.picklist(['gzip', 'br'])),
        }),
      ),
    ),
  getServersGetPyMISPVersion: oc
    .route({
      method: 'GET',
      path: '/servers/getPyMISPVersion',
      tags: ['Servers'],
      summary: 'Get current instance PyMISP version',
      successDescription: 'Server PyMISP version',
    })
    .output(
      v.partial(v.object({ version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })) })),
    ),
  getServersServerSettings: oc
    .route({
      method: 'GET',
      path: '/servers/serverSettings',
      tags: ['Servers'],
      summary: 'Get current instance settings and diagnostics',
      successDescription: 'Server settings and diagnostics',
    })
    .output(
      v.partial(
        v.object({
          version: v.partial(
            v.object({
              current: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
              newest: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
              upToDate: v.pipe(v.string(), v.metadata({ examples: ['same'] })),
            }),
          ),
          phpSettings: v.partial(
            v.object({
              max_execution_time: PhpServerSettingSchema,
              memory_limit: PhpServerSettingSchema,
              upload_max_filesize: PhpServerSettingSchema,
              post_max_size: PhpServerSettingSchema,
            }),
          ),
          gpgStatus: v.pipe(v.string(), v.metadata({ examples: ['FAIL: Failed to load GnuPG'] })),
          proxyStatus: v.pipe(
            v.string(),
            v.metadata({ examples: ['not configured (so not tested)'] }),
          ),
          zmqStatus: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          stix: v.partial(
            v.object({
              operational: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              stix: ServerPackageVersionSchema,
              cybox: ServerPackageVersionSchema,
              mixbox: ServerPackageVersionSchema,
              maec: ServerPackageVersionSchema,
              stix2: ServerPackageVersionSchema,
              pymisp: ServerPackageVersionSchema,
            }),
          ),
          moduleStatus: v.partial(
            v.object({
              Enrichment: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              Import: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              Export: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              Cortex: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            }),
          ),
          writeableDirs: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  '/tmp': 0,
                  '/var/www/MISP/app/tmp': 0,
                  '/var/www/MISP/app/files': 0,
                  '/var/www/MISP/app/files/scripts/tmp': 0,
                },
              ],
            }),
          ),
          writeableFiles: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
              ],
            }),
          ),
          readableFiles: v.pipe(
            v.object({}),
            v.metadata({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] }),
          ),
          dbDiagnostics: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  admin_settings: {
                    table: 'admin_settings',
                    used: '0.03 MB',
                    reclaimable: '0 MB',
                    data_in_bytes: 16384,
                    index_in_bytes: 16384,
                    reclaimable_in_bytes: 0,
                  },
                },
              ],
            }),
          ),
          dbSchemaDiagnostics: v.partial(
            v.object({
              dataSource: v.pipe(v.string(), v.metadata({ examples: ['Database/Mysql'] })),
              actual_db_version: v.pipe(
                v.pipe(v.string(), v.regex(/^\d+$/)),
                v.metadata({ examples: ['68'] }),
              ),
              checked_table_column: v.array(
                v.pipe(v.string(), v.metadata({ examples: ['column_name'] })),
              ),
              diagnostic: v.object({}),
              diagnostic_index: v.union([
                v.pipe(
                  v.object({}),
                  v.metadata({
                    examples: [
                      {
                        event_reports: {
                          event_id: {
                            message: 'Column `event_id` is indexed but should not',
                            sql: 'DROP INDEX `event_id` ON event_reports;',
                          },
                        },
                      },
                    ],
                  }),
                ),
                v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
              ]),
              expected_db_version: v.pipe(
                v.pipe(v.string(), v.regex(/^\d+$/)),
                v.metadata({ examples: ['70'] }),
              ),
              error: v.string(),
              update_locked: v.boolean(),
              remaining_lock_time: v.pipe(v.number(), v.metadata({ examples: [0] })),
              update_fail_number_reached: v.boolean(),
              indexes: v.pipe(
                v.object({}),
                v.metadata({ examples: [{ admin_settings: { id: true, setting: false } }] }),
              ),
              columnPerTable: v.pipe(
                v.object({}),
                v.metadata({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] }),
              ),
            }),
          ),
          redisInfo: v.pipe(
            v.object({}),
            v.metadata({
              examples: [
                {
                  extensionVersion: '5.1.1',
                  connection: true,
                  redis_version: '5.0.7',
                  redis_git_sha1: 0,
                  redis_git_dirty: 0,
                  redis_build_id: '636cde3b5c7a3923',
                  redis_mode: 'standalone',
                  os: 'Linux 5.8.0-50-generic x86_64',
                  arch_bits: 64,
                  multiplexing_api: 'epoll',
                  atomicvar_api: 'atomic-builtin',
                  gcc_version: '9.2.1',
                  process_id: 1051,
                  run_id: 'f894944d92c978df93a18821fb5ebe30dfd0b257',
                  tcp_port: 6379,
                  uptime_in_seconds: 327116,
                  uptime_in_days: 3,
                  hz: 10,
                  configured_hz: 10,
                  lru_clock: 10365184,
                  executable: '/usr/bin/redis-server',
                  config_file: '/etc/redis/redis.conf',
                  connected_clients: 18,
                  client_recent_max_input_buffer: 2,
                  client_recent_max_output_buffer: 0,
                  blocked_clients: 0,
                  used_memory: 1309488,
                  used_memory_human: '1.25M',
                  used_memory_rss: 5541888,
                  used_memory_rss_human: '5.29M',
                  used_memory_peak: 1410464,
                  used_memory_peak_human: '1.35M',
                  used_memory_peak_perc: '92.84%',
                  used_memory_overhead: 1200800,
                  used_memory_startup: 796232,
                  used_memory_dataset: 108688,
                  used_memory_dataset_perc: '21.18%',
                  allocator_allocated: 1480176,
                  allocator_active: 1896448,
                  allocator_resident: 5890048,
                  total_system_memory: 33406590976,
                  total_system_memory_human: '31.11G',
                  used_memory_lua: 41984,
                  used_memory_lua_human: '41.00K',
                  used_memory_scripts: 0,
                  used_memory_scripts_human: '0B',
                  number_of_cached_scripts: 0,
                  maxmemory: 0,
                  maxmemory_human: '0B',
                  maxmemory_policy: 'noeviction',
                  allocator_frag_ratio: 1.28,
                  allocator_frag_bytes: 416272,
                  allocator_rss_ratio: 3.11,
                  allocator_rss_bytes: 3993600,
                  rss_overhead_ratio: 0.94,
                  rss_overhead_bytes: -348160,
                  mem_fragmentation_ratio: 4.24,
                  mem_fragmentation_bytes: 4233432,
                  mem_not_counted_for_evict: 0,
                  mem_replication_backlog: 0,
                  mem_clients_slaves: 0,
                  mem_clients_normal: 402912,
                  mem_aof_buffer: 0,
                  mem_allocator: 'jemalloc-5.2.1',
                  active_defrag_running: 0,
                  lazyfree_pending_objects: 0,
                  loading: 0,
                  rdb_changes_since_last_save: 0,
                  rdb_bgsave_in_progress: 0,
                  rdb_last_save_time: 1620977919,
                  rdb_last_bgsave_status: 'ok',
                  rdb_last_bgsave_time_sec: 0,
                  rdb_current_bgsave_time_sec: -1,
                  rdb_last_cow_size: 446464,
                  aof_enabled: 0,
                  aof_rewrite_in_progress: 0,
                  aof_rewrite_scheduled: 0,
                  aof_last_rewrite_time_sec: -1,
                  aof_current_rewrite_time_sec: -1,
                  aof_last_bgrewrite_status: 'ok',
                  aof_last_write_status: 'ok',
                  aof_last_cow_size: 0,
                  total_connections_received: 289,
                  total_commands_processed: 252747,
                  instantaneous_ops_per_sec: 7,
                  total_net_input_bytes: 12111506,
                  total_net_output_bytes: 1232466,
                  instantaneous_input_kbps: 0.36,
                  instantaneous_output_kbps: 0.03,
                  rejected_connections: 0,
                  sync_full: 0,
                  sync_partial_ok: 0,
                  sync_partial_err: 0,
                  expired_keys: 17,
                  expired_stale_perc: 0,
                  expired_time_cap_reached_count: 0,
                  evicted_keys: 0,
                  keyspace_hits: 70,
                  keyspace_misses: 62805,
                  pubsub_channels: 0,
                  pubsub_patterns: 0,
                  latest_fork_usec: 168,
                  migrate_cached_sockets: 0,
                  slave_expires_tracked_keys: 0,
                  active_defrag_hits: 0,
                  active_defrag_misses: 0,
                  active_defrag_key_hits: 0,
                  active_defrag_key_misses: 0,
                  role: 'master',
                  connected_slaves: 0,
                  master_replid: 'd5e7afcf4fd1a31e539a4eadd5caf2a7da6d121c',
                  master_replid2: 0,
                  master_repl_offset: 0,
                  second_repl_offset: -1,
                  repl_backlog_active: 0,
                  repl_backlog_size: 1048576,
                  repl_backlog_first_byte_offset: 0,
                  repl_backlog_histlen: 0,
                  used_cpu_sys: 195.014281,
                  used_cpu_user: 217.352183,
                  used_cpu_sys_children: 0.050885,
                  used_cpu_user_children: 0.076436,
                  cluster_enabled: 0,
                  db0: 'keys=15,expires=0,avg_ttl=0',
                  db13: 'keys=12,expires=4,avg_ttl=21265731140',
                },
              ],
            }),
          ),
          finalSettings: v.array(MispSettingSchema),
          extensions: v.partial(
            v.object({
              cli: v.partial(
                v.object({ phpversion: v.pipe(v.string(), v.metadata({ examples: ['7.4.3'] })) }),
              ),
              extensions: v.pipe(
                v.object({}),
                v.metadata({
                  examples: [
                    {
                      json: {
                        web_version: '7.4.3',
                        web_version_outdated: false,
                        cli_version: '7.4.3',
                        cli_version_outdated: false,
                        required: true,
                        info: null,
                      },
                    },
                  ],
                }),
              ),
            }),
          ),
          workers: v.partial(
            v.object({
              cache: WorkersStatusSchema,
              default: WorkersStatusSchema,
              email: WorkersStatusSchema,
              prio: WorkersStatusSchema,
              update: WorkersStatusSchema,
              scheduler: WorkersStatusSchema,
              proc_accessible: v.boolean(),
              controls: v.boolean(),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          cache: WorkersStatusSchema,
          default: WorkersStatusSchema,
          email: WorkersStatusSchema,
          prio: WorkersStatusSchema,
          update: WorkersStatusSchema,
          scheduler: WorkersStatusSchema,
          proc_accessible: v.boolean(),
          controls: v.boolean(),
        }),
      ),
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
      v.object({
        workerType: v.picklist(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/email'] })),
        }),
      ),
    ),
  postServersStopWorkerWorkerPid: oc
    .route({
      method: 'POST',
      path: '/servers/stopWorker/{workerPid}',
      tags: ['Servers'],
      summary: 'Stop worker',
      successDescription: 'Stop worker response',
    })
    .input(v.object({ workerPid: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/1234'] })),
        }),
      ),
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
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/killAllWorkers'] })),
        }),
      ),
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
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartWorkers'] })),
        }),
      ),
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
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartDeadWorkers'] })),
        }),
      ),
    ),
  postServersUpdate: oc
    .route({
      method: 'POST',
      path: '/servers/update',
      tags: ['Servers'],
      summary: 'Update server',
      successDescription: 'Update server response',
    })
    .output(
      v.partial(
        v.object({
          results: v.array(
            v.union([
              UpdateServerResultItemSchema,
              v.pipe(
                v.string(),
                v.metadata({ examples: ['Update failed, you are not on branch'] }),
              ),
            ]),
          ),
        }),
      ),
    ),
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
      v.union([
        v.partial(
          v.object({
            Galaxy: v.nullable(v.object({})),
            Noticelist: v.nullable(v.object({})),
            Warninglist: v.nullable(v.object({})),
            Taxonomy: v.nullable(v.object({})),
            ObjectTemplate: v.nullable(v.object({})),
            ObjectRelationship: v.nullable(v.object({})),
          }),
        ),
        v.partial(
          v.object({
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Server updateJSON job queued. Job ID: 181'] }),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/cache'] })),
        }),
      ),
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
      v.partial(
        v.object({
          Server: v.partial(
            v.object({
              url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
              uuid: UUIDSchema,
              authkey: AuthKeyRawSchema,
              Organisation: v.partial(v.object({ name: OrganisationNameSchema, uuid: UUIDSchema })),
            }),
          ),
        }),
      ),
    ),
  getServersGetInstanceUUID: oc
    .route({
      method: 'GET',
      path: '/servers/getInstanceUUID',
      tags: ['Servers'],
      summary: 'Get instance UUID',
      successDescription: 'Get instance UUID response',
    })
    .output(v.partial(v.object({ uuid: UUIDSchema }))),
  getServersGetSettingSettingName: oc
    .route({
      method: 'GET',
      path: '/servers/getSetting/{settingName}',
      tags: ['Servers'],
      summary: 'Get server setting by name',
      successDescription: 'Get setting response',
    })
    .input(
      v.object({
        settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
      }),
    )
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
      v.object({
        settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
        value: v.optional(v.union([v.string(), v.boolean(), v.number(), v.object({})])),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/servers/serverSettingsEdit'] })),
        }),
      ),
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
      v.partial(
        v.object({
          name: ServerNameSchema,
          url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
          uuid: UUIDSchema,
          authkey: AuthKeyRawSchema,
          Organisation: v.partial(v.object({ name: OrganisationNameSchema })),
        }),
      ),
    )
    .output(v.partial(v.object({ Server: ServerSchema }))),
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
      v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
    ),
  postSharingGroupsEditSharingGroupId: oc
    .route({
      method: 'POST',
      path: '/sharing_groups/edit/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Edit a sharing group',
      successDescription: 'Get sharing group response',
    })
    .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
    ),
  deleteSharingGroupsDeleteSharingGroupId: oc
    .route({
      method: 'DELETE',
      path: '/sharing_groups/delete/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Delete a sharing group',
      successDescription: 'Delete sharing group response',
    })
    .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/delete/1'] })),
        }),
      ),
    ),
  getSharingGroups: oc
    .route({
      method: 'GET',
      path: '/sharing_groups',
      tags: ['Sharing Groups'],
      summary: 'Get a list of sharing groups',
      successDescription: 'Get sharing groups response',
    })
    .output(v.partial(v.object({ response: v.array(SharingGroupListItemSchema) }))),
  getSharingGroupsViewSharingGroupId: oc
    .route({
      method: 'GET',
      path: '/sharing_groups/view/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Get a sharing group by ID',
      successDescription: 'Get sharing group response',
    })
    .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          SharingGroup: SharingGroupSchema,
          Organisation: OrganisationSchema,
          SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
          SharingGroupServer: v.array(SharingGroupServerSchema),
          editable: v.boolean(),
          deletable: v.boolean(),
        }),
      ),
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
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation added to the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation added to the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addOrg'] })),
        }),
      ),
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
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeOrg'] })),
        }),
      ),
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
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        serverId: v.union([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server added to the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server added to the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addServer'] })),
        }),
      ),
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
      v.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: v.union([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server removed from the sharing group.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server removed from the sharing group.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeServer'] })),
        }),
      ),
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
    .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: oc
    .route({
      method: 'DELETE',
      path: '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Delete a sharing group blueprint',
      successDescription: 'Response when sharing group blueprint was deleted successfully',
    })
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    ),
  postSharingGroupBlueprintsDetachSharingGroupBlueprintId: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/detach/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Detach the sharing group from a sharing group blueprint',
      successDescription: 'Response when sharing group was detached from a blueprint successfully',
    })
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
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
      v.object({
        sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]),
        SharingGroupBlueprint: v.optional(SharingGroupBlueprintEditSchema),
      }),
    )
    .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Execute a sharing group blueprint, regenerating the sharing group',
      successDescription: 'Response when sharing group blueprint was executed successfully',
    })
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    ),
  getSharingGroupBlueprintsIndex: oc
    .route({
      method: 'GET',
      path: '/sharing_group_blueprints/index',
      tags: ['Sharing Group Blueprints'],
      summary: 'View the list of sharing group blueprints',
      successDescription: 'Sharing group blueprint index response',
    })
    .output(
      v.array(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))),
    ),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: oc
    .route({
      method: 'GET',
      path: '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'View a sharing group blueprint',
      successDescription: 'Sharing group blueprint response',
    })
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))),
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
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.array(
        v.partial(
          v.object({
            Organisation: v.partial(
              v.object({
                id: OrganisationIdSchema,
                uuid: UUIDSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['Axiom'] })),
                sector: v.pipe(v.string(), v.metadata({ examples: ['Esports'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['Commercial'] })),
                nationality: v.pipe(v.string(), v.metadata({ examples: ['South Korea'] })),
              }),
            ),
          }),
        ),
      ),
    ),
  getFeeds: oc
    .route({
      method: 'GET',
      path: '/feeds',
      tags: ['Feeds'],
      summary: 'Get a list of feeds',
      successDescription: 'Get feeds response',
    })
    .output(v.array(v.partial(v.object({ Feed: FeedSchema })))),
  getFeedsViewFeedId: oc
    .route({
      method: 'GET',
      path: '/feeds/view/{feedId}',
      tags: ['Feeds'],
      summary: 'Get a feed by ID',
      successDescription: 'Get feed response',
    })
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Feed: FeedSchema }))),
  postFeedsAdd: oc
    .route({
      method: 'POST',
      path: '/feeds/add',
      tags: ['Feeds'],
      summary: 'Add a feed',
      successDescription: 'Get feed response',
    })
    .input(
      v.partial(
        v.object({
          name: FeedNameSchema,
          provider: FeedProviderSchema,
          url: FeedUrlSchema,
          rules: FeedRulesSchema,
          enabled: FeedEnabledFlagSchema,
          distribution: DistributionLevelIdSchema,
          sharing_group_id: SharingGroupIdSchema,
          tag_id: TagIdSchema,
          source_format: FeedSourceFormatSchema,
          fixed_event: FeedFixedEventSchema,
          delta_merge: FeedDeltaMergeFlagSchema,
          event_id: EventIdSchema,
          publish: PublishedFlagSchema,
          override_ids: FeedOverrideIDSFlagSchema,
          input_source: FeedInputSourceSchema,
          delete_local_file: FeedDeleteLocalFileFlagSchema,
          lookup_visible: FeedLookupVisibleFlagSchema,
          headers: FeedHeadersSchema,
          caching_enabled: FeedCachingEnabledFlagSchema,
          force_to_ids: FeedForceToIDSFlagSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ Feed: FeedSchema }))),
  putFeedsEditFeedId: oc
    .route({
      method: 'PUT',
      path: '/feeds/edit/{feedId}',
      tags: ['Feeds'],
      summary: 'Edit a feed',
      successDescription: 'Get feed response',
    })
    .input(
      v.object({
        feedId: v.union([FeedIdSchema, UUIDSchema]),
        id: v.optional(FeedIdSchema),
        name: v.optional(FeedNameSchema),
        provider: v.optional(FeedProviderSchema),
        url: v.optional(FeedUrlSchema),
        rules: v.optional(FeedRulesSchema),
        enabled: v.optional(FeedEnabledFlagSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
        tag_id: v.optional(TagIdSchema),
        source_format: v.optional(FeedSourceFormatSchema),
        fixed_event: v.optional(FeedFixedEventSchema),
        delta_merge: v.optional(FeedDeltaMergeFlagSchema),
        event_id: v.optional(EventIdSchema),
        publish: v.optional(PublishedFlagSchema),
        override_ids: v.optional(FeedOverrideIDSFlagSchema),
        input_source: v.optional(FeedInputSourceSchema),
        delete_local_file: v.optional(FeedDeleteLocalFileFlagSchema),
        lookup_visible: v.optional(FeedLookupVisibleFlagSchema),
        headers: v.optional(FeedHeadersSchema),
        caching_enabled: v.optional(FeedCachingEnabledFlagSchema),
        force_to_ids: v.optional(FeedForceToIDSFlagSchema),
        orgc_id: v.optional(OrganisationIdSchema),
      }),
    )
    .output(v.partial(v.object({ Feed: FeedSchema }))),
  postFeedsEnableFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/enable/{feedId}',
      tags: ['Feeds'],
      summary: 'Enable feed',
      successDescription: 'Enable feed response',
    })
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/enable/1'] })),
        }),
      ),
    ),
  postFeedsDisableFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/disable/{feedId}',
      tags: ['Feeds'],
      summary: 'Disable feed',
      successDescription: 'Disable feed response',
    })
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/disable/1'] })),
        }),
      ),
    ),
  postFeedsCacheFeedsCacheFeedsScope: oc
    .route({
      method: 'POST',
      path: '/feeds/cacheFeeds/{cacheFeedsScope}',
      tags: ['Feeds'],
      summary: 'Cache feeds',
      successDescription: 'Cache feeds response',
    })
    .input(v.object({ cacheFeedsScope: v.picklist(['all', 'csv', 'freetext']) }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/cacheFeed'] })),
        }),
      ),
    ),
  postFeedsFetchFromFeedFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/fetchFromFeed/{feedId}',
      tags: ['Feeds'],
      summary: 'Fetch from feed by ID',
      successDescription: 'Fetch feed response',
    })
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution.'] }),
          ),
        }),
      ),
    ),
  postFeedsFetchFromAllFeeds: oc
    .route({
      method: 'POST',
      path: '/feeds/fetchFromAllFeeds',
      tags: ['Feeds'],
      summary: 'Fetch from all feeds',
      successDescription: 'Fetch all feeds response',
    })
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution.'] }),
          ),
        }),
      ),
    ),
  getWarninglists: oc
    .route({
      method: 'GET',
      path: '/warninglists',
      tags: ['Warninglists'],
      summary: 'Get a list of warninglists',
      successDescription: 'Get warninglists response',
    })
    .output(
      v.partial(
        v.object({
          Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))),
        }),
      ),
    ),
  postWarninglists: oc
    .route({
      method: 'POST',
      path: '/warninglists',
      tags: ['Warninglists'],
      summary: 'Search warninglists',
      successDescription: 'Get warninglists response',
    })
    .output(
      v.partial(
        v.object({
          Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))),
        }),
      ),
    ),
  postWarninglistsToggleEnable: oc
    .route({
      method: 'POST',
      path: '/warninglists/toggleEnable',
      tags: ['Warninglists'],
      summary: 'Enable/disable warninglists',
      successDescription: 'Toggle enable warninglists response',
    })
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.pipe(v.string(), v.metadata({ examples: ['1 warninglist(s) disabled'] })),
        }),
      ),
    ),
  getWarninglistsViewWarninglistId: oc
    .route({
      method: 'GET',
      path: '/warninglists/view/{warninglistId}',
      tags: ['Warninglists'],
      summary: 'Get warninglist by ID',
      successDescription: 'Get warninglists response',
    })
    .input(v.object({ warninglistId: WarninglistIdSchema }))
    .output(v.partial(v.object({ Warninglist: WarninglistSchema }))),
  postWarninglistsCheckValue: oc
    .route({
      method: 'POST',
      path: '/warninglists/checkValue',
      tags: ['Warninglists'],
      summary: 'Check if a list of values matches any warninglists',
      successDescription: 'List of values matching warninglists response',
    })
    .input(v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] }))))
    .output(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
      ),
    ),
  postWarninglistsUpdate: oc
    .route({
      method: 'POST',
      path: '/warninglists/update',
      tags: ['Warninglists'],
      summary: 'Update warninglists',
      successDescription: 'List of values matching warninglists response',
    })
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.nullable(v.boolean()),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/warninglists/update'] })),
        }),
      ),
    ),
  getNoticelists: oc
    .route({
      method: 'GET',
      path: '/noticelists',
      tags: ['Noticelists'],
      summary: 'Get a list of noticelists',
      successDescription: 'Get noticelists response',
    })
    .output(v.array(v.partial(v.object({ Noticelist: NoticelistSchema })))),
  getNoticelistsViewNoticelistId: oc
    .route({
      method: 'GET',
      path: '/noticelists/view/{noticelistId}',
      tags: ['Noticelists'],
      summary: 'Get a noticelist by ID',
      successDescription: 'Get noticelist response',
    })
    .input(v.object({ noticelistId: NoticelistIdSchema }))
    .output(v.partial(v.object({ Noticelist: NoticelistSchema }))),
  postNoticelistsToggleEnableNoticelistId: oc
    .route({
      method: 'POST',
      path: '/noticelists/toggleEnable/{noticelistId}',
      tags: ['Noticelists'],
      summary: 'Enable/disable noticelist',
      successDescription: 'Toggle enable noticelist response',
    })
    .input(v.object({ noticelistId: NoticelistIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/toggleEnable/1'] })),
        }),
      ),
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
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/update'] })),
        }),
      ),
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
    .output(v.partial(v.object({ response: v.array(ObjectRestSearchListSchema) }))),
  postObjectsAddEventIdObjectTemplateId: oc
    .route({
      method: 'POST',
      path: '/objects/add/{eventId}/{objectTemplateId}',
      tags: ['Objects'],
      summary: 'Add an object to an event',
      successDescription: 'Object response',
    })
    .input(
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: v.union([ObjectTemplateIdSchema, UUIDSchema]),
        Attribute: v.optional(
          v.array(
            v.partial(
              v.object({
                category: AttributeCategorySchema,
                value: AttributeValueSchema,
                to_ids: ToIDSSchema,
                disable_correlation: DisableCorrelationFlagSchema,
                distribution: DistributionLevelIdSchema,
                comment: AttributeCommentSchema,
                object_relation: ObjectRelationSchema,
              }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ Object: ObjectSchema }))),
  getObjectsViewObjectId: oc
    .route({
      method: 'GET',
      path: '/objects/view/{objectId}',
      tags: ['Objects'],
      summary: 'Get object by ID',
      successDescription: 'Extended object response',
    })
    .input(v.object({ objectId: v.union([ObjectIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Object: ExtendedObjectSchema }))),
  deleteObjectsDeleteObjectIdHardDelete: oc
    .route({
      method: 'DELETE',
      path: '/objects/delete/{objectId}/{hardDelete}',
      tags: ['Objects'],
      summary: 'Delete object',
      successDescription: 'Delete object response',
    })
    .input(
      v.object({
        objectId: v.union([ObjectIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    )
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Object deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/objects/delete/1'] })),
        }),
      ),
    ),
  getSightingsIndexEventId: oc
    .route({
      method: 'GET',
      path: '/sightings/index/{eventId}',
      tags: ['Sightings'],
      summary: 'Get sightings by event ID',
      successDescription: 'Get sightings response',
    })
    .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
    .output(v.array(SightingSchema)),
  postSightingsAdd: oc
    .route({
      method: 'POST',
      path: '/sightings/add',
      tags: ['Sightings'],
      summary: 'Add sightings of a list of values',
      successDescription: 'Add sighting response',
    })
    .input(
      v.partial(
        v.object({
          values: v.array(AttributeValueSchema),
          timestamp: NullableTimestampSchema,
          filters: AttributeRestSearchFilterSchema,
        }),
      ),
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
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(SightingSchema),
  postSightingsDeleteSightingId: oc
    .route({
      method: 'POST',
      path: '/sightings/delete/{sightingId}',
      tags: ['Sightings'],
      summary: 'Delete sighting',
      successDescription: 'Delete sighting response',
    })
    .input(v.object({ sightingId: SightingIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sightings/delete/1'] })),
        }),
      ),
    ),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Get tags',
      successDescription: 'Tag list response',
    })
    .output(v.partial(v.object({ Tag: TagListSchema }))),
  getTagsViewTagId: oc
    .route({
      method: 'GET',
      path: '/tags/view/{tagId}',
      tags: ['Tags'],
      summary: 'Get tag by ID',
      successDescription: 'Tag response',
    })
    .input(v.object({ tagId: TagIdSchema }))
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
    .input(v.object({ tagId: TagIdSchema }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
          ),
        }),
      ),
    ),
  postTagsEditTagId: oc
    .route({
      method: 'POST',
      path: '/tags/edit/{tagId}',
      tags: ['Tags'],
      summary: 'Edit tag',
      successDescription: 'Tag response',
    })
    .input(
      v.object({
        tagId: TagIdSchema,
        name: v.optional(TagNameSchema),
        colour: v.optional(TagColourSchema),
        exportable: v.optional(IsExportableSchema),
        org_id: v.optional(OrganisationIdSchema),
        user_id: v.optional(UserIdSchema),
        hide_tag: v.optional(HideTagFlagSchema),
        numerical_value: v.optional(TagNumericalValueSchema),
        is_galaxy: v.optional(IsGalaxySchema),
        is_custom_galaxy: v.optional(IsCustomGalaxySchema),
        inherited: v.optional(IsInheritedSchema),
      }),
    )
    .output(v.partial(v.object({ Tag: TagSchema }))),
  getTagsSearchTagSearchTerm: oc
    .route({
      method: 'GET',
      path: '/tags/search/{tagSearchTerm}',
      tags: ['Tags'],
      summary: 'Search tag',
      successDescription: 'Search tag response',
    })
    .input(v.object({ tagSearchTerm: v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })) }))
    .output(v.array(ExtendedTagSchema)),
  getAuthKeys: oc
    .route({
      method: 'GET',
      path: '/auth_keys',
      tags: ['AuthKeys'],
      summary: 'Get auth keys',
      successDescription: 'Get auth keys response',
    })
    .output(
      v.array(
        v.partial(
          v.object({
            AuthKey: AuthKeySchema,
            User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
          }),
        ),
      ),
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
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: AuthKeyIdSchema,
          uuid: UUIDSchema,
          authkey_start: v.pipe(
            v.string(),
            v.description('Search term matching the first 4 characters of the authkey'),
          ),
          authkey_end: v.pipe(
            v.string(),
            v.description('Search term matching the last 4 characters of the authkey'),
          ),
          created: DateRestSearchFilterSchema,
          expiration: DateRestSearchFilterSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.pipe(
            v.string(),
            v.description('Stringified JSON array of the IP addresses.'),
            v.metadata({ examples: ['["127.0.0.1","127.0.0.2"]'] }),
          ),
          last_used: DateRestSearchFilterSchema,
        }),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            AuthKey: AuthKeySchema,
            User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
          }),
        ),
      ),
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
      v.object({
        userId: UserIdSchema,
        uuid: v.optional(UUIDSchema),
        read_only: v.optional(IsReadOnlySchema),
        user_id: v.optional(UserIdSchema),
        comment: v.optional(v.string()),
        allowed_ips: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ AuthKey: AuthKeySchema }))),
  getAuthKeysViewAuthKeyId: oc
    .route({
      method: 'GET',
      path: '/auth_keys/view/{authKeyId}',
      tags: ['AuthKeys'],
      summary: 'View auth key',
      successDescription: 'Auth key response',
    })
    .input(v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          AuthKey: AuthKeySchema,
          User: v.partial(
            v.object({
              id: UserIdSchema,
              org_id: v.nullable(OrganisationIdSchema),
              email: v.nullable(v.pipe(v.string(), v.email())),
            }),
          ),
        }),
      ),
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
      v.object({
        authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]),
        read_only: v.optional(IsReadOnlySchema),
        comment: v.optional(v.string()),
        allowed_ips: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          AuthKey: AuthKeySchema,
          User: v.partial(
            v.object({
              id: UserIdSchema,
              org_id: v.nullable(OrganisationIdSchema),
              email: v.nullable(v.pipe(v.string(), v.email())),
            }),
          ),
        }),
      ),
    ),
  deleteAuthKeysDeleteAuthKeyId: oc
    .route({
      method: 'DELETE',
      path: '/auth_keys/delete/{authKeyId}',
      tags: ['AuthKeys'],
      summary: 'Delete auth key',
      successDescription: 'Delete auth key response',
    })
    .input(v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/auth_keys/delete/1234'] })),
        }),
      ),
    ),
  getUserSettings: oc
    .route({
      method: 'GET',
      path: '/user_settings',
      tags: ['UserSettings'],
      summary: 'Get user settings',
      successDescription: 'Get user settings response',
    })
    .output(v.array(v.partial(v.object({ UserSetting: UserSettingSchema })))),
  postUserSettings: oc
    .route({
      method: 'POST',
      path: '/user_settings',
      tags: ['UserSettings'],
      summary: 'Search user settings',
      successDescription: 'Get user settings response',
    })
    .input(
      v.partial(
        v.object({
          id: UserSettingIdSchema,
          setting: UserSettingNameSchema,
          user_id: UserIdSchema,
        }),
      ),
    )
    .output(v.array(v.partial(v.object({ UserSetting: UserSettingSchema })))),
  getUserSettingsViewUserSettingId: oc
    .route({
      method: 'GET',
      path: '/user_settings/view/{userSettingId}',
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      successDescription: 'Get user setting response',
    })
    .input(v.object({ userSettingId: UserSettingIdSchema }))
    .output(v.partial(v.object({ UserSetting: UserSettingSchema }))),
  postUserSettingsSetSettingUserIdUserSettingName: oc
    .route({
      method: 'POST',
      path: '/user_settings/setSetting/{userId}/{userSettingName}',
      tags: ['UserSettings'],
      summary: 'Set user setting',
      successDescription: 'Get user setting response',
    })
    .input(v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(v.partial(v.object({ UserSetting: UserSettingSchema }))),
  getUserSettingsGetSettingUserIdUserSettingName: oc
    .route({
      method: 'GET',
      path: '/user_settings/getSetting/{userId}/{userSettingName}',
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      successDescription: 'Get user setting response',
    })
    .input(v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(v.partial(v.object({ UserSetting: UserSettingSchema }))),
  deleteUserSettingsDeleteUserSettingId: oc
    .route({
      method: 'DELETE',
      path: '/user_settings/delete/{userSettingId}',
      tags: ['UserSettings'],
      summary: 'Delete user setting by id',
      successDescription: 'Delete user setting response',
    })
    .input(v.object({ userSettingId: UserSettingIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/user_settings/delete/1234'] })),
        }),
      ),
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
      v.array(
        v.partial(
          v.object({
            Taxonomy: TaxonomySchema,
            total_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of related tags to this taxonomy.'),
            ),
            current_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of active related tags to this taxonomy.'),
            ),
          }),
        ),
      ),
    ),
  getTaxonomiesViewTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/view/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Get a taxonomy by ID',
      successDescription: 'Get taxonomy response',
    })
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(v.object({ Taxonomy: TaxonomySchema, entries: v.array(TaxonomyEntrySchema) })),
    ),
  postTaxonomiesEnableTaxonomyId: oc
    .route({
      method: 'POST',
      path: '/taxonomies/enable/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Enable taxonomy',
      successDescription: 'Enable taxonomy response',
    })
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/enable/1234'] })),
        }),
      ),
    ),
  postTaxonomiesDisableTaxonomyId: oc
    .route({
      method: 'POST',
      path: '/taxonomies/disable/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Disable taxonomy',
      successDescription: 'Disable taxonomy response',
    })
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/disabled/1234'] })),
        }),
      ),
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
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/update'] })),
        }),
      ),
    ),
  getTaxonomiesTaxonomyTagsTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/taxonomy_tags/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Get a taxonomy extended with tags used in events and attributes.',
      successDescription: 'Get taxonomy tags response',
    })
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({ Taxonomy: TaxonomySchema, entries: v.array(ExtendedTaxonomyEntrySchema) }),
      ),
    ),
  getTaxonomiesExportTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/export/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Export taxonomy.',
      successDescription: 'Export taxonomy response',
    })
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({
          namespace: TaxonomyNamespaceSchema,
          description: TaxonomyDescriptionSchema,
          version: v.pipe(v.number(), v.integer()),
          exclusive: v.boolean(),
          predicates: v.array(TaxonomyPredicateExportSchema),
          values: v.array(TaxonomyValueExportSchema),
        }),
      ),
    ),
}
