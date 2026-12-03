import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        response: z
          .object({ Attribute: AttributeRestSearchListSchema.exactOptional() })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddEventId: t.procedure
    .input(
      z.object({
        eventId: z.xor([EventIdSchema, UUIDSchema]),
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
    .output(z.object({ Attribute: AttributeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesEditAttributeId: t.procedure
    .input(z.object({ attributeId: z.xor([AttributeIdSchema, UUIDSchema]), body: AttributeSchema }))
    .output(z.object({ Attribute: AttributeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesDeleteAttributeId: t.procedure
    .input(z.object({ attributeId: z.xor([AttributeIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Attribute deleted.'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRestoreAttributeId: t.procedure
    .input(z.object({ attributeId: z.xor([AttributeIdSchema, UUIDSchema]) }))
    .output(z.object({ Attribute: AttributeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddTagAttributeIdTagIdLocalLocal: t.procedure
    .input(
      z.object({
        attributeId: z.string(),
        tagId: z.string(),
        local: z.union([z.literal(0), z.literal(1)]).default(0),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRemoveTagAttributeIdTagId: t.procedure
    .input(z.object({ attributeId: z.xor([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributes: t.procedure.output(AttributeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAttributesViewAttributeId: t.procedure
    .input(z.object({ attributeId: z.xor([AttributeIdSchema, UUIDSchema]) }))
    .output(z.object({ Attribute: AttributeSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesGetAttributeByB64ValueBase64Value: t.procedure
    .input(z.object({ base64Value: z.string().meta({ examples: ['MTkyLjE2OC4xLjE='] }) }))
    .output(z.array(AttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesAttributeStatisticsContextPercentage: t.procedure
    .input(z.object({ context: z.enum(['type', 'category']).default('type'), percentage: z.int() }))
    .output(AttributeStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesDescribeTypes: t.procedure.output(DescribeAttributeTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAttributesEnrichAttributeId: t.procedure
    .input(
      z.object({
        attributeId: z.xor([AttributeIdSchema, UUIDSchema]),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
