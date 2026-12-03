import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatformDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformDocsSwaggerUi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateAutocomplete: t.procedure
    .input(v.object({ q: v.string(), size: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateBesthitsearch: t.procedure.input(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateDisease: t.procedure
    .input(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateDiseaseDisease: t.procedure
    .input(v.object({ disease: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateDrugDRUGID: t.procedure
    .input(v.object({ drug_id: v.string(), DRUG_ID: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateEcoECOID: t.procedure.input(v.object({ ECO_ID: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateEnrichmentTargets: t.procedure
    .input(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateQuicksearch: t.procedure
    .input(v.object({ q: v.string(), size: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateRelation: t.procedure
    .input(v.pipe(v.string(), v.metadata({ examples: ['{"subject":["gene1", "gene2"]}\n'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationDiseaseDisease: t.procedure
    .input(v.object({ disease: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationTargetTarget: t.procedure
    .input(v.object({ target: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTarget: t.procedure
    .input(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateTargetExpression: t.procedure
    .input(v.object({ gene: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTargetExpression: t.procedure
    .input(v.pipe(v.string(), v.metadata({ examples: ['{"gene":["gene1", "gene2"]}\n'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateTargetTarget: t.procedure.input(v.object({ target: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicAssociation: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicAssociationFilter: t.procedure
    .input(
      v.object({
        target: v.optional(v.string()),
        disease: v.optional(v.string()),
        therapeutic_area: v.optional(v.string()),
        datasource: v.optional(v.string()),
        datatype: v.optional(v.string()),
        pathway: v.optional(v.string()),
        target_class: v.optional(v.string()),
        uniprotkw: v.optional(v.string()),
        direct: v.optional(v.boolean()),
        datastructure: v.optional(v.string()),
        fields: v.optional(v.string()),
        facets: v.optional(v.boolean(), false),
        scorevalue_min: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        scorevalue_max: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        scorevalue_types: v.optional(v.string()),
        size: v.optional(v.number()),
        from: v.optional(v.number()),
        format: v.optional(v.string()),
        sort: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicAssociationFilter: t.procedure
    .input(v.pipe(v.string(), v.metadata({ examples: ['{"target":["target1", "target2"]}\n'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicEvidence: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPublicEvidence: t.procedure
    .input(v.pipe(v.string(), v.metadata({ examples: ['{"id":["id1", "id2"]}\n'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicEvidenceFilter: t.procedure
    .input(
      v.object({
        target: v.optional(v.string()),
        disease: v.optional(v.string()),
        'data source': v.optional(v.string()),
        datatype: v.optional(v.string()),
        pathway: v.optional(v.string()),
        uniprotkw: v.optional(v.string()),
        datastructure: v.optional(v.string()),
        fields: v.optional(v.string()),
        scorevalue_min: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        scorevalue_max: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        sort: v.optional(v.string()),
        size: v.optional(v.number()),
        from: v.optional(v.number()),
        format: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicEvidenceFilter: t.procedure
    .input(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicSearch: t.procedure
    .input(
      v.object({
        q: v.string(),
        size: v.optional(v.string()),
        from: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicUtilsMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsStats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsTherapeuticareas: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformSwagger: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
