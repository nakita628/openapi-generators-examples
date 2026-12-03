import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const attributesRouter = t.router({
  postAttributesRestSearch: t.procedure
    .input(AttributeRestSearchFilterSchema)
    .output(
      v.partial(
        v.object({ response: v.partial(v.object({ Attribute: AttributeRestSearchListSchema })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddEventId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesEditAttributeId: t.procedure
    .input(
      v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]), body: AttributeSchema }),
    )
    .output(v.partial(v.object({ Attribute: AttributeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesDeleteAttributeId: t.procedure
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Attribute deleted.'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRestoreAttributeId: t.procedure
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Attribute: AttributeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddTagAttributeIdTagIdLocalLocal: t.procedure
    .input(
      v.object({
        attributeId: v.string(),
        tagId: v.string(),
        local: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRemoveTagAttributeIdTagId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributes: t.procedure.output(AttributeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAttributesViewAttributeId: t.procedure
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Attribute: AttributeSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesGetAttributeByB64ValueBase64Value: t.procedure
    .input(
      v.object({ base64Value: v.pipe(v.string(), v.metadata({ examples: ['MTkyLjE2OC4xLjE='] })) }),
    )
    .output(v.array(AttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesAttributeStatisticsContextPercentage: t.procedure
    .input(
      v.object({
        context: v.optional(v.picklist(['type', 'category']), 'type'),
        percentage: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AttributeStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesDescribeTypes: t.procedure.output(DescribeAttributeTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAttributesEnrichAttributeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
