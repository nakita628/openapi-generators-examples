import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(
    v.partial(
      v.object({ response: v.partial(v.object({ Attribute: AttributeRestSearchListSchema })) }),
    ),
  )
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
  .output(v.partial(v.object({ Attribute: AttributeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAttributesEditAttributeId = os
  .route({
    method: 'PUT',
    path: '/attributes/edit/{attributeId}',
    tags: ['Attributes'],
    summary: 'Edit an attribute',
    successDescription: 'An attribute',
  })
  .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Attribute: AttributeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttributesDeleteAttributeId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesRestoreAttributeId = os
  .route({
    method: 'POST',
    path: '/attributes/restore/{attributeId}',
    tags: ['Attributes'],
    summary: 'Restore an attribute',
    successDescription: 'An attribute',
  })
  .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Attribute: AttributeSchema })))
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
  .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Attribute: AttributeSchema })))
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
  .input(
    v.object({ base64Value: v.pipe(v.string(), v.metadata({ examples: ['MTkyLjE2OC4xLjE='] })) }),
  )
  .output(v.array(AttributeSchema))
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
