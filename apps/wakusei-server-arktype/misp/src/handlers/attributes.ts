import { os } from '@orpc/server'
import { type } from 'arktype'
import {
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
  DescribeAttributeTypesResponseSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  GalaxySchema,
  NullableMicroTimestampSchema,
  NullableObjectRelationSchema,
  NullableTimestampSchema,
  ObjectIdSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagSchema,
  TagIdSchema,
  TagSchema,
  ToIDSSchema,
  UUIDSchema,
} from '../components'

export const postAttributesRestSearch = os
  .route({
    method: 'POST',
    path: '/attributes/restSearch',
    tags: ['Attributes'],
    summary: '[restSearch] Get a filtered and paginated list of attributes',
    description: '**This is the recommended endpoint for searching attributes.**\n',
    successDescription: 'Rest search attributes response',
  })
  .input(AttributeRestSearchFilterSchema)
  .output(type({ 'response?': type({ 'Attribute?': AttributeRestSearchListSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesAddEventId = os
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
  .output(type({ 'Attribute?': AttributeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAttributesEditAttributeId = os
  .route({
    method: 'PUT',
    path: '/attributes/edit/{attributeId}',
    tags: ['Attributes'],
    summary: 'Edit an attribute',
    successDescription: 'An attribute',
  })
  .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
  .output(type({ 'Attribute?': AttributeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttributesDeleteAttributeId = os
  .route({
    method: 'DELETE',
    path: '/attributes/delete/{attributeId}',
    tags: ['Attributes'],
    summary: 'Delete an attribute',
    successDescription: 'Delete attribute response',
  })
  .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesRestoreAttributeId = os
  .route({
    method: 'POST',
    path: '/attributes/restore/{attributeId}',
    tags: ['Attributes'],
    summary: 'Restore an attribute',
    successDescription: 'An attribute',
  })
  .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
  .output(type({ 'Attribute?': AttributeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesAddTagAttributeIdTagIdLocalLocal = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesRemoveTagAttributeIdTagId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttributes = os
  .route({
    method: 'GET',
    path: '/attributes',
    tags: ['Attributes'],
    summary: 'Get a list of attributes',
    successDescription: 'A list of attributes',
  })
  .output(AttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttributesViewAttributeId = os
  .route({
    method: 'GET',
    path: '/attributes/view/{attributeId}',
    tags: ['Attributes'],
    summary: 'Get an attribute by ID',
    successDescription: 'An attribute',
  })
  .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
  .output(type({ 'Attribute?': AttributeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttributesGetAttributeByB64ValueBase64Value = os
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
  .output(type(AttributeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttributesAttributeStatisticsContextPercentage = os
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
  .output(AttributeStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttributesDescribeTypes = os
  .route({
    method: 'GET',
    path: '/attributes/describeTypes',
    tags: ['Attributes'],
    summary: 'Get a list of the available attribute types',
    successDescription: 'Describe attribute categories and types response',
  })
  .output(DescribeAttributeTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesEnrichAttributeId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
