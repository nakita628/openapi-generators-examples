import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    )
    .output(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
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
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: oc
    .route({
      method: 'DELETE',
      path: '/analystData/delete/{analystType}/{analystDataID}',
      tags: ['Analyst Data'],
      summary: 'Delete Analyst data',
      successDescription: 'Delete analyst data response',
    })
    .input(
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Analyst Note deleted.'] })
          .exactOptional(),
      }),
    ),
  getAnalystDataIndexAnalystType: oc
    .route({
      method: 'GET',
      path: '/analystData/index/{analystType}',
      tags: ['Analyst Data'],
      summary: 'List Analyst data',
      successDescription: 'A list of Analyst Data',
    })
    .input(z.object({ analystType: AnalystDataTypeSchema }))
    .output(z.array(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))),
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
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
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
      z.object({
        orgc_name: z.xor([OrganisationNameSchema, z.array(OrganisationNameSchema)]).exactOptional(),
      }),
    )
    .output(z.xor([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema])),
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
      z.object({
        response: z
          .object({ Attribute: AttributeRestSearchListSchema.exactOptional() })
          .exactOptional(),
      }),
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
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        event_id: EventIdSchema.exactOptional(),
        object_id: ObjectIdSchema.exactOptional(),
        object_relation: NullableObjectRelationSchema.exactOptional(),
        category: AttributeCategorySchema.exactOptional(),
        type: AttributeTypeSchema.exactOptional(),
        value: AttributeValueSchema.exactOptional(),
        to_ids: ToIDSSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        comment: AttributeCommentSchema.exactOptional(),
        deleted: SoftDeletedFlagSchema.exactOptional(),
        disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
        first_seen: z
          .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
          .exactOptional(),
        last_seen: z
          .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
          .exactOptional(),
        Tag: z.array(TagSchema).exactOptional(),
        Galaxy: z.array(GalaxySchema).exactOptional(),
      }),
    )
    .output(z.object({ Attribute: AttributeSchema.exactOptional() })),
  putAttributesEditAttributeId: oc
    .route({
      method: 'PUT',
      path: '/attributes/edit/{attributeId}',
      tags: ['Attributes'],
      summary: 'Edit an attribute',
      successDescription: 'An attribute',
    })
    .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }))
    .output(z.object({ Attribute: AttributeSchema.exactOptional() })),
  deleteAttributesDeleteAttributeId: oc
    .route({
      method: 'DELETE',
      path: '/attributes/delete/{attributeId}',
      tags: ['Attributes'],
      summary: 'Delete an attribute',
      successDescription: 'Delete attribute response',
    })
    .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Attribute deleted.'] })
          .exactOptional(),
      }),
    ),
  postAttributesRestoreAttributeId: oc
    .route({
      method: 'POST',
      path: '/attributes/restore/{attributeId}',
      tags: ['Attributes'],
      summary: 'Restore an attribute',
      successDescription: 'An attribute',
    })
    .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }))
    .output(z.object({ Attribute: AttributeSchema.exactOptional() })),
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
      z.object({
        attributeId: z.string(),
        tagId: z.string(),
        local: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0),
        attribute: z
          .string()
          .meta({ description: 'Attribute ID when path param id is not set', examples: ['12'] })
          .exactOptional(),
        attribute_ids: z
          .string()
          .meta({
            description: "JSON encoded array of attribute IDs when id is 'selected'",
            examples: ['["1","2"]'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
            examples: ['["tag","1","collection_1"]'],
          })
          .exactOptional(),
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
    ),
  postAttributesRemoveTagAttributeIdTagId: oc
    .route({
      method: 'POST',
      path: '/attributes/removeTag/{attributeId}/{tagId}',
      tags: ['Attributes'],
      summary: 'Remove a tag from an attribute',
      successDescription: 'Remove attribute tag response',
    })
    .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }))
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
    .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }))
    .output(z.object({ Attribute: AttributeSchema.exactOptional() })),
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
    .input(z.object({ base64Value: z.string().meta({ examples: ['MTkyLjE2OC4xLjE='] }) }))
    .output(z.array(AttributeSchema)),
  getAttributesAttributeStatisticsContextPercentage: oc
    .route({
      method: 'GET',
      path: '/attributes/attributeStatistics/{context}/{percentage}',
      tags: ['Attributes'],
      summary: 'Get the count of attributes per category',
      successDescription: 'Attribute statistics response',
    })
    .input(
      z.object({
        context: z.enum(['type', 'category']).default('type'),
        percentage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        attributeId: z.union([AttributeIdSchema, UUIDSchema]),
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
          .meta({ description: 'Present and `true` if the attribute was successfully enriched.' })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Status message of the operation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Job queued (job ID: 1).'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Job queued (job ID: 1).'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/attributes/enrich/1'] })
          .exactOptional(),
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
    .input(z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema))
    .output(z.object({ Collection: CollectionAddEditSchema.exactOptional() })),
  postCollectionsEditCollectionId: oc
    .route({
      method: 'POST',
      path: '/collections/edit/{collectionId}',
      tags: ['Collections'],
      summary: 'Edit a collection',
      successDescription: 'A collection',
    })
    .input(
      z.object({
        collectionId: z.union([CollectionIdSchema, UUIDSchema]),
        type: CollectionTypeSchema.exactOptional(),
        name: z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign Collection'] })
          .exactOptional(),
        description: CollectionDescriptionSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ Collection: CollectionAddEditSchema.exactOptional() })),
  deleteCollectionsDeleteCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/collections/delete/{collectionId}',
      tags: ['Collections'],
      summary: 'Delete a collection',
      successDescription: 'Delete collection response',
    })
    .input(z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Collection deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Collection deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/collections/delete/1'] })
          .exactOptional(),
        id: ModelIdSchema.exactOptional(),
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
    .input(z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }))
    .output(z.object({ Collection: CollectionFullSchema.exactOptional() })),
  postCollectionsIndexFilter: oc
    .route({
      method: 'POST',
      path: '/collections/index/{filter}',
      tags: ['Collections'],
      summary: 'Get a list of collections with optional filtering',
      successDescription: 'A list of collections',
    })
    .input(
      z.object({
        filter: z.enum(['my_collections', 'org_collections']),
        'Collection.uuid': z
          .string()
          .max(36)
          .meta({ examples: ['c99506a6-%'] })
          .exactOptional(),
        'Collection.type': z
          .string()
          .meta({ examples: ['campaign%'] })
          .exactOptional(),
        'Collection.name': z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign%'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({ Collection: CollectionFullNoElementsSchema.exactOptional() }))),
  getEventReportsViewEventReportId: oc
    .route({
      method: 'GET',
      path: '/eventReports/view/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Get event report by ID',
      successDescription: 'An Event Report',
    })
    .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
    .output(z.object({ EventReport: EventReportSchema.exactOptional() })),
  postEventReportsAddEventId: oc
    .route({
      method: 'POST',
      path: '/eventReports/add/{eventId}',
      tags: ['Event Report'],
      summary: 'Add Event Report',
      successDescription: 'An Event Report',
    })
    .input(
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        uuid: UUIDSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        name: EventReportNameSchema.exactOptional(),
        content: EventReportValueSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        deleted: SoftDeletedFlagSchema.exactOptional(),
      }),
    )
    .output(z.object({ EventReport: EventReportSchema.exactOptional() })),
  postEventReportsEditEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/edit/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Edit Event Report',
      successDescription: 'An Event Report',
    })
    .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
    .output(z.object({ EventReport: EventReportSchema.exactOptional() })),
  postEventReportsDeleteEventReportId: oc
    .route({
      method: 'POST',
      path: '/eventReports/delete/{eventReportId}',
      tags: ['Event Report'],
      summary: 'Delete Event Report',
      successDescription: 'Delete event report response',
    })
    .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/delete/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not deleted.'],
          })
          .exactOptional(),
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
      z.object({
        eventReportId: z.union([EventReportIdSchema, UUIDSchema]),
        hardDelete: z.enum(['0', '1']),
      }),
    )
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be soft deleted. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/delete/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not deleted.'],
          })
          .exactOptional(),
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
    .input(z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report 1 restored.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Event Report 1 could not be restored. Reasons: Errors'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/restore/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: ['Event Report was not restored.'],
          })
          .exactOptional(),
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
    .output(z.array(z.object({ EventReport: EventReportSchema.exactOptional() }))),
  postEventReportsImportReportFromUrlEventId: oc
    .route({
      method: 'POST',
      path: '/eventReports/importReportFromUrl/{eventId}',
      tags: ['Event Report'],
      summary: 'Import Report From URL',
      successDescription: 'Import from URL Event Report response',
    })
    .input(
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        url: z
          .string()
          .meta({ examples: ['https://domain.example/blogpost/123.pdf'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description:
              '`true` if the event report was successfully created, `false` if it failed',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Event report imported'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Report downloaded and created'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/eventReport/importReportFromUrl/1'] })
          .exactOptional(),
        errors: z
          .string()
          .nullable()
          .meta({
            description: 'Only present if an error occurred when deleting the event',
            examples: [
              'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
            ],
          })
          .exactOptional(),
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
    .output(z.object({ response: EventRestSearchListSchema.exactOptional() })),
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
    .output(EditedEventSchema),
  deleteEventsDeleteEventId: oc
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
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({
            description: '`true` if the event was successfully deleted, `false` if it failed',
          })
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
          .meta({
            description: 'Event creation date is greater or equal',
            examples: ['2021-03-05'],
          })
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
    .output(ExtendedEventListSchema),
  getEventsViewEventId: oc
    .route({
      method: 'GET',
      path: '/events/view/{eventId}',
      tags: ['Events'],
      summary: 'Get event by ID',
      successDescription: 'An event with extended properties',
    })
    .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
    .output(z.object({ Event: ExtendedEventSchema.exactOptional() })),
  postEventsPublishEventId: oc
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
    ),
  postEventsUnpublishEventId: oc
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
    ),
  postEventsRemoveTagEventIdTagId: oc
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
    ),
  getGalaxies: oc
    .route({
      method: 'GET',
      path: '/galaxies',
      tags: ['Galaxies'],
      summary: 'Get galaxies',
      successDescription: 'A list of galaxies',
    })
    .output(z.array(z.object({ Galaxy: GalaxySchema.exactOptional() }))),
  postGalaxies: oc
    .route({
      method: 'POST',
      path: '/galaxies',
      tags: ['Galaxies'],
      summary: 'Search galaxies',
      successDescription: 'A list of galaxies',
    })
    .input(z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() }))
    .output(z.array(z.object({ Galaxy: GalaxySchema.exactOptional() }))),
  getGalaxiesViewGalaxyId: oc
    .route({
      method: 'GET',
      path: '/galaxies/view/{galaxyId}',
      tags: ['Galaxies'],
      summary: 'Get galaxy by ID',
      successDescription: 'A extended galaxy response',
    })
    .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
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
      z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxies updated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxies updated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/update'] })
          .exactOptional(),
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
    .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxy deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxy deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/delete'] })
          .exactOptional(),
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
    .input(z.array(ImportGalaxyClusterItemSchema))
    .output(
      z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/import'] })
          .exactOptional(),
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
      z.object({
        galaxyId: z.union([GalaxyIdSchema, UUIDSchema]),
        Galaxy: z
          .object({
            default: z
              .boolean()
              .meta({
                description:
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            custom: z
              .boolean()
              .meta({
                description:
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            distribution: z
              .xor([DistributionLevelIdSchema, z.array(DistributionLevelIdSchema)])
              .meta({
                description:
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
              })
              .exactOptional(),
            format: z
              .enum(['default', 'misp-galaxy'])
              .meta({
                description:
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.xor([z.array(GalaxyClusterSchema), GalaxyMispFormatSchema])),
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal: oc
    .route({
      method: 'POST',
      path: '/galaxies/attachCluster/{attachTargetId}/{attachTargetType}/local:{local}',
      tags: ['Galaxies'],
      summary: 'Attach the galaxy cluster tag a given entity',
      successDescription: 'Attach galaxy cluster response',
    })
    .input(
      z.object({
        attachTargetId: z.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: z.enum(['event', 'attribute', 'tag_collection']),
        local: IsLocalSchema,
        Galaxy: z
          .object({
            target_id: z
              .int32()
              .meta({ description: 'Target galaxy cluster to attach.', examples: [1235] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: 'Present and `true` if the galaxy cluster was successfully attached.',
          })
          .exactOptional(),
        success: z
          .string()
          .meta({
            description: 'Status message of the operation.',
            examples: ['Cluster attached.'],
          })
          .exactOptional(),
        check_publish: z.boolean().exactOptional(),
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
    .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })),
  putGalaxyClustersEditGalaxyClusterId: oc
    .route({
      method: 'PUT',
      path: '/galaxy_clusters/edit/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Edit galaxy cluster',
      successDescription: 'Galaxy cluster by ID response',
    })
    .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })),
  getGalaxyClustersIndexGalaxyId: oc
    .route({
      method: 'GET',
      path: '/galaxy_clusters/index/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Get galaxy clusters',
      successDescription: 'Get galaxy clusters response',
    })
    .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }))),
  postGalaxyClustersIndexGalaxyId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/index/{galaxyId}',
      tags: ['Galaxy Clusters'],
      summary: 'Search galaxy clusters',
      successDescription: 'Get galaxy clusters response',
    })
    .input(
      z.object({
        galaxyId: z.union([GalaxyIdSchema, UUIDSchema]),
        context: z.enum(['all', 'default', 'org', 'deleted']).exactOptional(),
        searchall: z
          .string()
          .meta({
            description:
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            examples: ['botnet'],
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }))),
  getGalaxyClustersViewGalaxyClusterId: oc
    .route({
      method: 'GET',
      path: '/galaxy_clusters/view/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Get galaxy cluster by ID',
      successDescription: 'Extended galaxy cluster by ID response',
    })
    .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(z.object({ GalaxyCluster: ExtendedGalaxyClusterSchema.exactOptional() })),
  postGalaxyClustersPublishGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/publish/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Publish galaxy cluster',
      successDescription: 'Publish galaxy cluster response',
    })
    .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'] })
          .exactOptional(),
      }),
    ),
  postGalaxyClustersUnpublishGalaxyClusterId: oc
    .route({
      method: 'POST',
      path: '/galaxy_clusters/unpublish/{galaxyClusterId}',
      tags: ['Galaxy Clusters'],
      summary: 'Unpublish galaxy cluster',
      successDescription: 'Unpublish galaxy cluster response',
    })
    .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GalaxyCluster unpublished'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['GalaxyCluster unpublished'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/publish/1'] })
          .exactOptional(),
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
    .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/delete/1'] })
          .exactOptional(),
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
    .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GalaxyCluster restored'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['GalaxyCluster restored'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/restore/1'] })
          .exactOptional(),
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
    .input(z.object({ userId: UserIdSchema, firstTimeReset: z.enum(['0', '1']) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['New credentials sent.'] })
          .exactOptional(),
      }),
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
    .input(z.object({ userId: UserIdSchema }))
    .output(UserSchema),
  deleteAdminUsersDeleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/delete/{userId}',
      tags: ['Users'],
      summary: 'Delete user',
      successDescription: 'Delete user response',
    })
    .input(z.object({ userId: UserIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['User deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['User deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/admin/users/delete/1'] })
          .exactOptional(),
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
    .input(z.object({ userId: UserIdSchema }))
    .output(ExtendedUserSchema),
  deleteUsersTotpDeleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/totp_delete/{userId}',
      tags: ['Users'],
      summary: 'Delete user TOTP',
      successDescription: 'Delete user TOTP response',
    })
    .input(z.object({ userId: UserIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['User TOTP deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['User TOTP deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/users/totp_delete/1'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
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
      z.object({
        organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
        name: OrganisationNameSchema.exactOptional(),
        type: OrganisationTypeSchema.exactOptional(),
        nationality: z.string().nullable().exactOptional(),
        sector: z.string().nullable().exactOptional(),
        contacts: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        local: z.boolean().nullable().exactOptional(),
        uuid: z.uuid().nullable().exactOptional(),
        restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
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
    .input(z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/admin/organisations/delete/1'] })
          .exactOptional(),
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
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: LogIdSchema.exactOptional(),
        title: LogTitleSchema.exactOptional(),
        created: z
          .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
          .exactOptional(),
        model: ModelNameSchema.exactOptional(),
        model_id: ModelIdSchema.exactOptional(),
        action: LogActionTypeSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        change: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%name () => (ORGNAME)%'],
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Text search for log organisation name property',
            examples: ['ORG_%'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%updated by User%'],
          })
          .exactOptional(),
        ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
      }),
    )
    .output(z.array(z.object({ Log: LogSchema.exactOptional() }))),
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
    .input(z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) }))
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
    .output(z.object({ Server: ServerSchema.exactOptional() })),
  putServersEditServerId: oc
    .route({
      method: 'PUT',
      path: '/servers/edit/{serverId}',
      tags: ['Servers'],
      summary: 'Edit server',
      successDescription: 'Server response',
    })
    .input(z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) }))
    .output(z.object({ Server: ServerSchema.exactOptional() })),
  postServersDeleteServerId: oc
    .route({
      method: 'POST',
      path: '/servers/delete/{serverId}',
      tags: ['Servers'],
      summary: 'Delete server',
      successDescription: 'Delete server response',
    })
    .input(z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/delete/1'] })
          .exactOptional(),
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
      z.object({
        serverId: z.union([ServerIdSchema, UUIDSchema]),
        pullTechnique: z.enum(['full', 'incremental', 'pull_relevant_clusters']),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/pull/1'] })
          .exactOptional(),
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
      z.object({
        serverId: z.union([ServerIdSchema, UUIDSchema]),
        pushTechnique: z.enum(['full', 'incremental']),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/push/1'] })
          .exactOptional(),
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
      z.object({
        version: z
          .string()
          .meta({ examples: ['2.4.142'] })
          .exactOptional(),
        perm_sync: z.boolean().nullable().exactOptional(),
        perm_sighting: z.boolean().nullable().exactOptional(),
        perm_galaxy_editor: z.boolean().nullable().exactOptional(),
        request_encoding: z.array(z.enum(['gzip', 'br'])).exactOptional(),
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
    .output(
      z.object({
        version: z
          .string()
          .meta({ examples: ['2.4.142'] })
          .exactOptional(),
      }),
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
      z.object({
        version: z
          .object({
            current: z
              .string()
              .meta({ examples: ['v2.4.142'] })
              .exactOptional(),
            newest: z
              .string()
              .meta({ examples: ['v2.4.142'] })
              .exactOptional(),
            upToDate: z
              .string()
              .meta({ examples: ['same'] })
              .exactOptional(),
          })
          .exactOptional(),
        phpSettings: z
          .object({
            max_execution_time: PhpServerSettingSchema.exactOptional(),
            memory_limit: PhpServerSettingSchema.exactOptional(),
            upload_max_filesize: PhpServerSettingSchema.exactOptional(),
            post_max_size: PhpServerSettingSchema.exactOptional(),
          })
          .exactOptional(),
        gpgStatus: z
          .string()
          .meta({ examples: ['FAIL: Failed to load GnuPG'] })
          .exactOptional(),
        proxyStatus: z
          .string()
          .meta({ examples: ['not configured (so not tested)'] })
          .exactOptional(),
        zmqStatus: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        stix: z
          .object({
            operational: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            stix: ServerPackageVersionSchema.exactOptional(),
            cybox: ServerPackageVersionSchema.exactOptional(),
            mixbox: ServerPackageVersionSchema.exactOptional(),
            maec: ServerPackageVersionSchema.exactOptional(),
            stix2: ServerPackageVersionSchema.exactOptional(),
            pymisp: ServerPackageVersionSchema.exactOptional(),
          })
          .exactOptional(),
        moduleStatus: z
          .object({
            Enrichment: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            Import: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            Export: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            Cortex: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
          })
          .exactOptional(),
        writeableDirs: z
          .object({})
          .meta({
            examples: [
              {
                '/tmp': 0,
                '/var/www/MISP/app/tmp': 0,
                '/var/www/MISP/app/files': 0,
                '/var/www/MISP/app/files/scripts/tmp': 0,
              },
            ],
          })
          .exactOptional(),
        writeableFiles: z
          .object({})
          .meta({
            examples: [
              { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
            ],
          })
          .exactOptional(),
        readableFiles: z
          .object({})
          .meta({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] })
          .exactOptional(),
        dbDiagnostics: z
          .object({})
          .meta({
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
          })
          .exactOptional(),
        dbSchemaDiagnostics: z
          .object({
            dataSource: z
              .string()
              .meta({ examples: ['Database/Mysql'] })
              .exactOptional(),
            actual_db_version: z
              .string()
              .regex(/^\d+$/)
              .meta({ examples: ['68'] })
              .exactOptional(),
            checked_table_column: z
              .array(z.string().meta({ examples: ['column_name'] }))
              .exactOptional(),
            diagnostic: z.object({}).exactOptional(),
            diagnostic_index: z
              .union([
                z
                  .object({})
                  .meta({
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
                z.array(z.object({})).meta({ examples: [[]] }),
              ])
              .exactOptional(),
            expected_db_version: z
              .string()
              .regex(/^\d+$/)
              .meta({ examples: ['70'] })
              .exactOptional(),
            error: z.string().exactOptional(),
            update_locked: z.boolean().exactOptional(),
            remaining_lock_time: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            update_fail_number_reached: z.boolean().exactOptional(),
            indexes: z
              .object({})
              .meta({ examples: [{ admin_settings: { id: true, setting: false } }] })
              .exactOptional(),
            columnPerTable: z
              .object({})
              .meta({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] })
              .exactOptional(),
          })
          .exactOptional(),
        redisInfo: z
          .object({})
          .meta({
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
          })
          .exactOptional(),
        finalSettings: z.array(MispSettingSchema).exactOptional(),
        extensions: z
          .object({
            cli: z
              .object({
                phpversion: z
                  .string()
                  .meta({ examples: ['7.4.3'] })
                  .exactOptional(),
              })
              .exactOptional(),
            extensions: z
              .object({})
              .meta({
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
              })
              .exactOptional(),
          })
          .exactOptional(),
        workers: z
          .object({
            cache: WorkersStatusSchema.exactOptional(),
            default: WorkersStatusSchema.exactOptional(),
            email: WorkersStatusSchema.exactOptional(),
            prio: WorkersStatusSchema.exactOptional(),
            update: WorkersStatusSchema.exactOptional(),
            scheduler: WorkersStatusSchema.exactOptional(),
            proc_accessible: z.boolean().exactOptional(),
            controls: z.boolean().exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        cache: WorkersStatusSchema.exactOptional(),
        default: WorkersStatusSchema.exactOptional(),
        email: WorkersStatusSchema.exactOptional(),
        prio: WorkersStatusSchema.exactOptional(),
        update: WorkersStatusSchema.exactOptional(),
        scheduler: WorkersStatusSchema.exactOptional(),
        proc_accessible: z.boolean().exactOptional(),
        controls: z.boolean().exactOptional(),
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
      z.object({
        workerType: z.enum(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Worker start signal sent'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Worker start signal sent'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/startWorker/email'] })
          .exactOptional(),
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
    .input(z.object({ workerPid: z.string().regex(/^\d+$/) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Worker stop signal sent'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Worker stop signal sent'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/startWorker/1234'] })
          .exactOptional(),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Killing workers.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Killing workers.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/killAllWorkers'] })
          .exactOptional(),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/restartWorkers'] })
          .exactOptional(),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Restarting workers.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/restartDeadWorkers'] })
          .exactOptional(),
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
    .output(
      z.object({
        results: z
          .array(
            z.union([
              UpdateServerResultItemSchema,
              z.string().meta({ examples: ['Update failed, you are not on branch'] }),
            ]),
          )
          .exactOptional(),
      }),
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
      z.xor([
        z.object({
          Galaxy: z.object({}).nullable().exactOptional(),
          Noticelist: z.object({}).nullable().exactOptional(),
          Warninglist: z.object({}).nullable().exactOptional(),
          Taxonomy: z.object({}).nullable().exactOptional(),
          ObjectTemplate: z.object({}).nullable().exactOptional(),
          ObjectRelationship: z.object({}).nullable().exactOptional(),
        }),
        z.object({
          message: z
            .string()
            .meta({ examples: ['Server updateJSON job queued. Job ID: 181'] })
            .exactOptional(),
        }),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server caching job initiated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server caching job initiated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/cache'] })
          .exactOptional(),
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
      z.object({
        Server: z
          .object({
            url: z
              .string()
              .meta({ examples: ['https://misppriv.circl.lu'] })
              .exactOptional(),
            uuid: UUIDSchema.exactOptional(),
            authkey: AuthKeyRawSchema.exactOptional(),
            Organisation: z
              .object({
                name: OrganisationNameSchema.exactOptional(),
                uuid: UUIDSchema.exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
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
    .output(z.object({ uuid: UUIDSchema.exactOptional() })),
  getServersGetSettingSettingName: oc
    .route({
      method: 'GET',
      path: '/servers/getSetting/{settingName}',
      tags: ['Servers'],
      summary: 'Get server setting by name',
      successDescription: 'Get setting response',
    })
    .input(z.object({ settingName: z.string().meta({ examples: ['MISP.background_jobs'] }) }))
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
      z.object({
        settingName: z.string().meta({ examples: ['MISP.background_jobs'] }),
        value: z.union([z.string(), z.boolean(), z.number(), z.object({})]).exactOptional(),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Field updated'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Field updated'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/servers/serverSettingsEdit'] })
          .exactOptional(),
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
      z.object({
        name: ServerNameSchema.exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu'] })
          .exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey: AuthKeyRawSchema.exactOptional(),
        Organisation: z.object({ name: OrganisationNameSchema.exactOptional() }).exactOptional(),
      }),
    )
    .output(z.object({ Server: ServerSchema.exactOptional() })),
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
      z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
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
    .input(z.object({ sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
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
    .input(z.object({ sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['SharingGroup deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SharingGroup deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/delete/1'] })
          .exactOptional(),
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
    .output(z.object({ response: z.array(SharingGroupListItemSchema).exactOptional() })),
  getSharingGroupsViewSharingGroupId: oc
    .route({
      method: 'GET',
      path: '/sharing_groups/view/{sharingGroupId}',
      tags: ['Sharing Groups'],
      summary: 'Get a sharing group by ID',
      successDescription: 'Get sharing group response',
    })
    .input(z.object({ sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        SharingGroup: SharingGroupSchema.exactOptional(),
        Organisation: OrganisationSchema.exactOptional(),
        SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
        SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
        editable: z.boolean().exactOptional(),
        deletable: z.boolean().exactOptional(),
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
      z.object({
        sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation added to the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation added to the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/addOrg'] })
          .exactOptional(),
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
      z.object({
        sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation removed from the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation removed from the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/removeOrg'] })
          .exactOptional(),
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
      z.object({
        sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]),
        serverId: z.union([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server added to the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server added to the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/addServer'] })
          .exactOptional(),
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
      z.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: z.union([ServerIdSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Server removed from the sharing group.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Server removed from the sharing group.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_groups/removeServer'] })
          .exactOptional(),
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
    .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() })),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: oc
    .route({
      method: 'DELETE',
      path: '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Delete a sharing group blueprint',
      successDescription: 'Response when sharing group blueprint was deleted successfully',
    })
    .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['SharingGroupBlueprint deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SharingGroupBlueprint deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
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
    .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sharing group detached.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Sharing group detached.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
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
      z.object({
        sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]),
        SharingGroupBlueprint: SharingGroupBlueprintEditSchema.exactOptional(),
      }),
    )
    .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() })),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: oc
    .route({
      method: 'POST',
      path: '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'Execute a sharing group blueprint, regenerating the sharing group',
      successDescription: 'Response when sharing group blueprint was executed successfully',
    })
    .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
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
    .output(
      z.array(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() })),
    ),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: oc
    .route({
      method: 'GET',
      path: '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
      tags: ['Sharing Group Blueprints'],
      summary: 'View a sharing group blueprint',
      successDescription: 'Sharing group blueprint response',
    })
    .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() })),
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
    .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.array(
        z.object({
          Organisation: z
            .object({
              id: OrganisationIdSchema.exactOptional(),
              uuid: UUIDSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Axiom'] })
                .exactOptional(),
              sector: z
                .string()
                .meta({ examples: ['Esports'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Commercial'] })
                .exactOptional(),
              nationality: z
                .string()
                .meta({ examples: ['South Korea'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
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
    .output(z.array(z.object({ Feed: FeedSchema.exactOptional() }))),
  getFeedsViewFeedId: oc
    .route({
      method: 'GET',
      path: '/feeds/view/{feedId}',
      tags: ['Feeds'],
      summary: 'Get a feed by ID',
      successDescription: 'Get feed response',
    })
    .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
    .output(z.object({ Feed: FeedSchema.exactOptional() })),
  postFeedsAdd: oc
    .route({
      method: 'POST',
      path: '/feeds/add',
      tags: ['Feeds'],
      summary: 'Add a feed',
      successDescription: 'Get feed response',
    })
    .input(
      z.object({
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ Feed: FeedSchema.exactOptional() })),
  putFeedsEditFeedId: oc
    .route({
      method: 'PUT',
      path: '/feeds/edit/{feedId}',
      tags: ['Feeds'],
      summary: 'Edit a feed',
      successDescription: 'Get feed response',
    })
    .input(
      z.object({
        feedId: z.union([FeedIdSchema, UUIDSchema]),
        id: FeedIdSchema.exactOptional(),
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ Feed: FeedSchema.exactOptional() })),
  postFeedsEnableFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/enable/{feedId}',
      tags: ['Feeds'],
      summary: 'Enable feed',
      successDescription: 'Enable feed response',
    })
    .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Feed enabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed enabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/enable/1'] })
          .exactOptional(),
      }),
    ),
  postFeedsDisableFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/disable/{feedId}',
      tags: ['Feeds'],
      summary: 'Disable feed',
      successDescription: 'Disable feed response',
    })
    .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Feed disabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed disabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/disable/1'] })
          .exactOptional(),
      }),
    ),
  postFeedsCacheFeedsCacheFeedsScope: oc
    .route({
      method: 'POST',
      path: '/feeds/cacheFeeds/{cacheFeedsScope}',
      tags: ['Feeds'],
      summary: 'Cache feeds',
      successDescription: 'Cache feeds response',
    })
    .input(z.object({ cacheFeedsScope: z.enum(['all', 'csv', 'freetext']) }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Feed caching job initiated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed caching job initiated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/cacheFeed'] })
          .exactOptional(),
      }),
    ),
  postFeedsFetchFromFeedFeedId: oc
    .route({
      method: 'POST',
      path: '/feeds/fetchFromFeed/{feedId}',
      tags: ['Feeds'],
      summary: 'Fetch from feed by ID',
      successDescription: 'Fetch feed response',
    })
    .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        result: z
          .string()
          .meta({ examples: ['Pull queued for background execution.'] })
          .exactOptional(),
      }),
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
      z.object({
        result: z
          .string()
          .meta({ examples: ['Pull queued for background execution.'] })
          .exactOptional(),
      }),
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
      z.object({
        Warninglists: z
          .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
          .exactOptional(),
      }),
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
      z.object({
        Warninglists: z
          .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
          .exactOptional(),
      }),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['1 warninglist(s) disabled'] })
          .exactOptional(),
      }),
    ),
  getWarninglistsViewWarninglistId: oc
    .route({
      method: 'GET',
      path: '/warninglists/view/{warninglistId}',
      tags: ['Warninglists'],
      summary: 'Get warninglist by ID',
      successDescription: 'Get warninglists response',
    })
    .input(z.object({ warninglistId: WarninglistIdSchema }))
    .output(z.object({ Warninglist: WarninglistSchema.exactOptional() })),
  postWarninglistsCheckValue: oc
    .route({
      method: 'POST',
      path: '/warninglists/checkValue',
      tags: ['Warninglists'],
      summary: 'Check if a list of values matches any warninglists',
      successDescription: 'List of values matching warninglists response',
    })
    .input(z.array(z.string().meta({ examples: ['10.128.0.2'] })))
    .output(
      z
        .object({})
        .meta({
          examples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().nullable().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 1 warninglists.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 1 warninglists.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/warninglists/update'] })
          .exactOptional(),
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
    .output(z.array(z.object({ Noticelist: NoticelistSchema.exactOptional() }))),
  getNoticelistsViewNoticelistId: oc
    .route({
      method: 'GET',
      path: '/noticelists/view/{noticelistId}',
      tags: ['Noticelists'],
      summary: 'Get a noticelist by ID',
      successDescription: 'Get noticelist response',
    })
    .input(z.object({ noticelistId: NoticelistIdSchema }))
    .output(z.object({ Noticelist: NoticelistSchema.exactOptional() })),
  postNoticelistsToggleEnableNoticelistId: oc
    .route({
      method: 'POST',
      path: '/noticelists/toggleEnable/{noticelistId}',
      tags: ['Noticelists'],
      summary: 'Enable/disable noticelist',
      successDescription: 'Toggle enable noticelist response',
    })
    .input(z.object({ noticelistId: NoticelistIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Noticelist enabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Noticelist enabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/noticelists/toggleEnable/1'] })
          .exactOptional(),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 1 noticelists.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 1 noticelists.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/noticelists/update'] })
          .exactOptional(),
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
    .output(z.object({ response: z.array(ObjectRestSearchListSchema).exactOptional() })),
  postObjectsAddEventIdObjectTemplateId: oc
    .route({
      method: 'POST',
      path: '/objects/add/{eventId}/{objectTemplateId}',
      tags: ['Objects'],
      summary: 'Add an object to an event',
      successDescription: 'Object response',
    })
    .input(
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: z.union([ObjectTemplateIdSchema, UUIDSchema]),
        Attribute: z
          .array(
            z.object({
              category: AttributeCategorySchema.exactOptional(),
              value: AttributeValueSchema.exactOptional(),
              to_ids: ToIDSSchema.exactOptional(),
              disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
              distribution: DistributionLevelIdSchema.exactOptional(),
              comment: AttributeCommentSchema.exactOptional(),
              object_relation: ObjectRelationSchema.exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ Object: ObjectSchema.exactOptional() })),
  getObjectsViewObjectId: oc
    .route({
      method: 'GET',
      path: '/objects/view/{objectId}',
      tags: ['Objects'],
      summary: 'Get object by ID',
      successDescription: 'Extended object response',
    })
    .input(z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]) }))
    .output(z.object({ Object: ExtendedObjectSchema.exactOptional() })),
  deleteObjectsDeleteObjectIdHardDelete: oc
    .route({
      method: 'DELETE',
      path: '/objects/delete/{objectId}/{hardDelete}',
      tags: ['Objects'],
      summary: 'Delete object',
      successDescription: 'Delete object response',
    })
    .input(
      z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]), hardDelete: z.enum(['0', '1']) }),
    )
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Object deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Object deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/objects/delete/1'] })
          .exactOptional(),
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
    .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
    .output(z.array(SightingSchema)),
  postSightingsAdd: oc
    .route({
      method: 'POST',
      path: '/sightings/add',
      tags: ['Sightings'],
      summary: 'Add sightings of a list of values',
      successDescription: 'Add sighting response',
    })
    .input(
      z.object({
        values: z.array(AttributeValueSchema).exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        filters: AttributeRestSearchFilterSchema.exactOptional(),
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
    .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }))
    .output(SightingSchema),
  postSightingsDeleteSightingId: oc
    .route({
      method: 'POST',
      path: '/sightings/delete/{sightingId}',
      tags: ['Sightings'],
      summary: 'Delete sighting',
      successDescription: 'Delete sighting response',
    })
    .input(z.object({ sightingId: SightingIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sighting successfully deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Sighting successfully deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sightings/delete/1'] })
          .exactOptional(),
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
    .output(z.object({ Tag: TagListSchema.exactOptional() })),
  getTagsViewTagId: oc
    .route({
      method: 'GET',
      path: '/tags/view/{tagId}',
      tags: ['Tags'],
      summary: 'Get tag by ID',
      successDescription: 'Tag response',
    })
    .input(z.object({ tagId: TagIdSchema }))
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
    .input(z.object({ tagId: TagIdSchema }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Tag deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Tag deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu/tags/delete/1'] })
          .exactOptional(),
      }),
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
      z.object({
        tagId: TagIdSchema,
        name: TagNameSchema.exactOptional(),
        colour: TagColourSchema.exactOptional(),
        exportable: IsExportableSchema.exactOptional(),
        org_id: OrganisationIdSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        hide_tag: HideTagFlagSchema.exactOptional(),
        numerical_value: TagNumericalValueSchema.exactOptional(),
        is_galaxy: IsGalaxySchema.exactOptional(),
        is_custom_galaxy: IsCustomGalaxySchema.exactOptional(),
        inherited: IsInheritedSchema.exactOptional(),
      }),
    )
    .output(z.object({ Tag: TagSchema.exactOptional() })),
  getTagsSearchTagSearchTerm: oc
    .route({
      method: 'GET',
      path: '/tags/search/{tagSearchTerm}',
      tags: ['Tags'],
      summary: 'Search tag',
      successDescription: 'Search tag response',
    })
    .input(z.object({ tagSearchTerm: z.string().meta({ examples: ['%tlp%'] }) }))
    .output(z.array(ExtendedTagSchema)),
  getAuthKeys: oc
    .route({
      method: 'GET',
      path: '/auth_keys',
      tags: ['AuthKeys'],
      summary: 'Get auth keys',
      successDescription: 'Get auth keys response',
    })
    .output(
      z.array(
        z.object({
          AuthKey: AuthKeySchema.exactOptional(),
          User: z
            .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
            .exactOptional(),
        }),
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
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: AuthKeyIdSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey_start: z
          .string()
          .meta({ description: 'Search term matching the first 4 characters of the authkey' })
          .exactOptional(),
        authkey_end: z
          .string()
          .meta({ description: 'Search term matching the last 4 characters of the authkey' })
          .exactOptional(),
        created: DateRestSearchFilterSchema.exactOptional(),
        expiration: DateRestSearchFilterSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .string()
          .meta({
            description: 'Stringified JSON array of the IP addresses.',
            examples: ['["127.0.0.1","127.0.0.2"]'],
          })
          .exactOptional(),
        last_used: DateRestSearchFilterSchema.exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          AuthKey: AuthKeySchema.exactOptional(),
          User: z
            .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
            .exactOptional(),
        }),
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
      z.object({
        userId: UserIdSchema,
        uuid: UUIDSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    )
    .output(z.object({ AuthKey: AuthKeySchema.exactOptional() })),
  getAuthKeysViewAuthKeyId: oc
    .route({
      method: 'GET',
      path: '/auth_keys/view/{authKeyId}',
      tags: ['AuthKeys'],
      summary: 'View auth key',
      successDescription: 'Auth key response',
    })
    .input(z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({
            id: UserIdSchema.exactOptional(),
            org_id: OrganisationIdSchema.nullable().exactOptional(),
            email: z.email().nullable().exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]),
        read_only: IsReadOnlySchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({
            id: UserIdSchema.exactOptional(),
            org_id: OrganisationIdSchema.nullable().exactOptional(),
            email: z.email().nullable().exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['AuthKey deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['AuthKey deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/auth_keys/delete/1234'] })
          .exactOptional(),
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
    .output(z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() }))),
  postUserSettings: oc
    .route({
      method: 'POST',
      path: '/user_settings',
      tags: ['UserSettings'],
      summary: 'Search user settings',
      successDescription: 'Get user settings response',
    })
    .input(
      z.object({
        id: UserSettingIdSchema.exactOptional(),
        setting: UserSettingNameSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      }),
    )
    .output(z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() }))),
  getUserSettingsViewUserSettingId: oc
    .route({
      method: 'GET',
      path: '/user_settings/view/{userSettingId}',
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      successDescription: 'Get user setting response',
    })
    .input(z.object({ userSettingId: UserSettingIdSchema }))
    .output(z.object({ UserSetting: UserSettingSchema.exactOptional() })),
  postUserSettingsSetSettingUserIdUserSettingName: oc
    .route({
      method: 'POST',
      path: '/user_settings/setSetting/{userId}/{userSettingName}',
      tags: ['UserSettings'],
      summary: 'Set user setting',
      successDescription: 'Get user setting response',
    })
    .input(z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(z.object({ UserSetting: UserSettingSchema.exactOptional() })),
  getUserSettingsGetSettingUserIdUserSettingName: oc
    .route({
      method: 'GET',
      path: '/user_settings/getSetting/{userId}/{userSettingName}',
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      successDescription: 'Get user setting response',
    })
    .input(z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(z.object({ UserSetting: UserSettingSchema.exactOptional() })),
  deleteUserSettingsDeleteUserSettingId: oc
    .route({
      method: 'DELETE',
      path: '/user_settings/delete/{userSettingId}',
      tags: ['UserSettings'],
      summary: 'Delete user setting by id',
      successDescription: 'Delete user setting response',
    })
    .input(z.object({ userSettingId: UserSettingIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Setting deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Setting deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/user_settings/delete/1234'] })
          .exactOptional(),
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
      z.array(
        z.object({
          Taxonomy: TaxonomySchema.exactOptional(),
          total_count: z
            .int()
            .meta({ description: 'Amount of related tags to this taxonomy.' })
            .exactOptional(),
          current_count: z
            .int()
            .meta({ description: 'Amount of active related tags to this taxonomy.' })
            .exactOptional(),
        }),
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
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        entries: z.array(TaxonomyEntrySchema).exactOptional(),
      }),
    ),
  postTaxonomiesEnableTaxonomyId: oc
    .route({
      method: 'POST',
      path: '/taxonomies/enable/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Enable taxonomy',
      successDescription: 'Enable taxonomy response',
    })
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Taxonomy enabled'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Taxonomy enabled'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/enable/1234'] })
          .exactOptional(),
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
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Taxonomy disabled'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Taxonomy disabled'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/disabled/1234'] })
          .exactOptional(),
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
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/update'] })
          .exactOptional(),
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
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        entries: z.array(ExtendedTaxonomyEntrySchema).exactOptional(),
      }),
    ),
  getTaxonomiesExportTaxonomyId: oc
    .route({
      method: 'GET',
      path: '/taxonomies/export/{taxonomyId}',
      tags: ['Taxonomies'],
      summary: 'Export taxonomy.',
      successDescription: 'Export taxonomy response',
    })
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        namespace: TaxonomyNamespaceSchema.exactOptional(),
        description: TaxonomyDescriptionSchema.exactOptional(),
        version: z.int().exactOptional(),
        exclusive: z.boolean().exactOptional(),
        predicates: z.array(TaxonomyPredicateExportSchema).exactOptional(),
        values: z.array(TaxonomyValueExportSchema).exactOptional(),
      }),
    ),
}
