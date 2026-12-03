import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(AttributeRestSearchFilterSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.Struct({ Attribute: Schema.optionalKey(AttributeRestSearchListSchema) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          event_id: Schema.optionalKey(EventIdSchema),
          object_id: Schema.optionalKey(ObjectIdSchema),
          object_relation: Schema.optionalKey(NullableObjectRelationSchema),
          category: Schema.optionalKey(AttributeCategorySchema),
          type: Schema.optionalKey(AttributeTypeSchema),
          value: Schema.optionalKey(AttributeValueSchema),
          to_ids: Schema.optionalKey(ToIDSSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          timestamp: Schema.optionalKey(NullableTimestampSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          comment: Schema.optionalKey(AttributeCommentSchema),
          deleted: Schema.optionalKey(SoftDeletedFlagSchema),
          disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
          first_seen: Schema.optionalKey(
            Schema.Union([
              NullableMicroTimestampSchema,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
          last_seen: Schema.optionalKey(
            Schema.Union([
              NullableMicroTimestampSchema,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
          Tag: Schema.optionalKey(Schema.Array(TagSchema)),
          Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesEditAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]),
          body: AttributeSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesDeleteAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Attribute deleted.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRestoreAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddTagAttributeIdTagIdLocalLocal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeId: Schema.String,
          tagId: Schema.String,
          local: Schema.Literals([0, 1]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          attribute: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute ID when path param id is not set',
              jsonSchemaExamples: ['12'],
            }),
          ),
          attribute_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: "JSON encoded array of attribute IDs when id is 'selected'",
              jsonSchemaExamples: ['["1","2"]'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
              jsonSchemaExamples: ['["tag","1","collection_1"]'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the tag was successfully added, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Present if the tag was successfully added',
              jsonSchemaExamples: ['Tag added.'],
            }),
          ),
          check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Tag could not be added.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRemoveTagAttributeIdTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]),
          tagId: TagIdSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the tag was successfully removed, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Present if the tag was successfully added',
              jsonSchemaExamples: ['Tag removed.'],
            }),
          ),
          check_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Tag could not be added.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributes: t.procedure.output(Schema.toStandardSchemaV1(AttributeListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAttributesViewAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ Attribute: Schema.optionalKey(AttributeSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesGetAttributeByB64ValueBase64Value: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base64Value: Schema.String.annotate({ jsonSchemaExamples: ['MTkyLjE2OC4xLjE='] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttributeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesAttributeStatisticsContextPercentage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.Literals(['type', 'category']).pipe(
            Schema.withDecodingDefault(Effect.succeed('type')),
          ),
          percentage: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeStatisticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesDescribeTypes: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeAttributeTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesEnrichAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]),
          reversedns: Schema.optionalKey(Schema.Boolean),
          sigma_syntax_validator: Schema.optionalKey(Schema.Boolean),
          ods_enrich: Schema.optionalKey(Schema.Boolean),
          recordedfuture: Schema.optionalKey(Schema.Boolean),
          eupi: Schema.optionalKey(Schema.Boolean),
          docx_enrich: Schema.optionalKey(Schema.Boolean),
          passivetotal: Schema.optionalKey(Schema.Boolean),
          abuseipdb: Schema.optionalKey(Schema.Boolean),
          ransomcoindb: Schema.optionalKey(Schema.Boolean),
          domaintools: Schema.optionalKey(Schema.Boolean),
          crowdstrike_falcon: Schema.optionalKey(Schema.Boolean),
          google_safe_browsing: Schema.optionalKey(Schema.Boolean),
          geoip_country: Schema.optionalKey(Schema.Boolean),
          joesandbox_query: Schema.optionalKey(Schema.Boolean),
          crowdsec: Schema.optionalKey(Schema.Boolean),
          geoip_asn: Schema.optionalKey(Schema.Boolean),
          rbl: Schema.optionalKey(Schema.Boolean),
          yeti: Schema.optionalKey(Schema.Boolean),
          ocr_enrich: Schema.optionalKey(Schema.Boolean),
          onyphe: Schema.optionalKey(Schema.Boolean),
          odt_enrich: Schema.optionalKey(Schema.Boolean),
          socialscan: Schema.optionalKey(Schema.Boolean),
          sophoslabs_intelix: Schema.optionalKey(Schema.Boolean),
          mmdb_lookup: Schema.optionalKey(Schema.Boolean),
          vmray_submit: Schema.optionalKey(Schema.Boolean),
          trustar_enrich: Schema.optionalKey(Schema.Boolean),
          ipinfo: Schema.optionalKey(Schema.Boolean),
          backscatter_io: Schema.optionalKey(Schema.Boolean),
          ipasn: Schema.optionalKey(Schema.Boolean),
          urlscan: Schema.optionalKey(Schema.Boolean),
          threatcrowd: Schema.optionalKey(Schema.Boolean),
          html_to_markdown: Schema.optionalKey(Schema.Boolean),
          yara_query: Schema.optionalKey(Schema.Boolean),
          sigma_queries: Schema.optionalKey(Schema.Boolean),
          xforceexchange: Schema.optionalKey(Schema.Boolean),
          whois: Schema.optionalKey(Schema.Boolean),
          pdf_enrich: Schema.optionalKey(Schema.Boolean),
          threatfox: Schema.optionalKey(Schema.Boolean),
          clamav: Schema.optionalKey(Schema.Boolean),
          vmware_nsx: Schema.optionalKey(Schema.Boolean),
          'sigmf-expand': Schema.optionalKey(Schema.Boolean),
          urlhaus: Schema.optionalKey(Schema.Boolean),
          stix2_pattern_syntax_validator: Schema.optionalKey(Schema.Boolean),
          censys_enrich: Schema.optionalKey(Schema.Boolean),
          variotdbs: Schema.optionalKey(Schema.Boolean),
          joesandbox_submit: Schema.optionalKey(Schema.Boolean),
          virustotal_public: Schema.optionalKey(Schema.Boolean),
          macaddress_io: Schema.optionalKey(Schema.Boolean),
          mcafee_insights_enrich: Schema.optionalKey(Schema.Boolean),
          countrycode: Schema.optionalKey(Schema.Boolean),
          shodan: Schema.optionalKey(Schema.Boolean),
          dnsdb_query: Schema.optionalKey(Schema.Boolean),
          greynoise: Schema.optionalKey(Schema.Boolean),
          xlsx_enrich: Schema.optionalKey(Schema.Boolean),
          lastline_submit: Schema.optionalKey(Schema.Boolean),
          assemblyline_submit: Schema.optionalKey(Schema.Boolean),
          hashlookup: Schema.optionalKey(Schema.Boolean),
          apivoid: Schema.optionalKey(Schema.Boolean),
          lastline_query: Schema.optionalKey(Schema.Boolean),
          eql: Schema.optionalKey(Schema.Boolean),
          cuckoo_submit: Schema.optionalKey(Schema.Boolean),
          hyasinsight: Schema.optionalKey(Schema.Boolean),
          assemblyline_query: Schema.optionalKey(Schema.Boolean),
          circl_passivedns: Schema.optionalKey(Schema.Boolean),
          securitytrails: Schema.optionalKey(Schema.Boolean),
          hashdd: Schema.optionalKey(Schema.Boolean),
          geoip_city: Schema.optionalKey(Schema.Boolean),
          qrcode: Schema.optionalKey(Schema.Boolean),
          sourcecache: Schema.optionalKey(Schema.Boolean),
          threatminer: Schema.optionalKey(Schema.Boolean),
          cytomic_orion: Schema.optionalKey(Schema.Boolean),
          iprep: Schema.optionalKey(Schema.Boolean),
          qintel_qsentry: Schema.optionalKey(Schema.Boolean),
          wiki: Schema.optionalKey(Schema.Boolean),
          cve: Schema.optionalKey(Schema.Boolean),
          btc_scam_check: Schema.optionalKey(Schema.Boolean),
          whoisfreaks: Schema.optionalKey(Schema.Boolean),
          google_search: Schema.optionalKey(Schema.Boolean),
          malwarebazaar: Schema.optionalKey(Schema.Boolean),
          intel471: Schema.optionalKey(Schema.Boolean),
          btc_steroids: Schema.optionalKey(Schema.Boolean),
          mwdb: Schema.optionalKey(Schema.Boolean),
          dbl_spamhaus: Schema.optionalKey(Schema.Boolean),
          onyphe_full: Schema.optionalKey(Schema.Boolean),
          ipqs_fraud_and_risk_scoring: Schema.optionalKey(Schema.Boolean),
          farsight_passivedns: Schema.optionalKey(Schema.Boolean),
          cve_advanced: Schema.optionalKey(Schema.Boolean),
          cpe: Schema.optionalKey(Schema.Boolean),
          'passive-ssh': Schema.optionalKey(Schema.Boolean),
          vulners: Schema.optionalKey(Schema.Boolean),
          yara_syntax_validator: Schema.optionalKey(Schema.Boolean),
          jinja_template_rendering: Schema.optionalKey(Schema.Boolean),
          virustotal: Schema.optionalKey(Schema.Boolean),
          macvendors: Schema.optionalKey(Schema.Boolean),
          vulndb: Schema.optionalKey(Schema.Boolean),
          circl_passivessl: Schema.optionalKey(Schema.Boolean),
          dns: Schema.optionalKey(Schema.Boolean),
          otx: Schema.optionalKey(Schema.Boolean),
          bgpranking: Schema.optionalKey(Schema.Boolean),
          extract_url_components: Schema.optionalKey(Schema.Boolean),
          'intelmq_eventdb.experimental': Schema.optionalKey(Schema.Boolean),
          apiosintds: Schema.optionalKey(Schema.Boolean),
          pptx_enrich: Schema.optionalKey(Schema.Boolean),
          hibp: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Present and `true` if the attribute was successfully enriched.',
            }),
          ),
          success: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Status message of the operation.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Job queued (job ID: 1).'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Job queued (job ID: 1).'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/attributes/enrich/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
