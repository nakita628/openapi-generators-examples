import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatformDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformDocsSwaggerUi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateAutocomplete: t.procedure
    .input(z.object({ q: z.string(), size: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateBesthitsearch: t.procedure.input(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateDisease: t.procedure
    .input(
      z.string().meta({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateDiseaseDisease: t.procedure
    .input(z.object({ disease: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateDrugDRUGID: t.procedure
    .input(z.object({ drug_id: z.string(), DRUG_ID: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateEcoECOID: t.procedure.input(z.object({ ECO_ID: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateEnrichmentTargets: t.procedure
    .input(
      z
        .string()
        .meta({
          examples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateQuicksearch: t.procedure
    .input(z.object({ q: z.string(), size: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateRelation: t.procedure
    .input(z.string().meta({ examples: ['{"subject":["gene1", "gene2"]}\n'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationDiseaseDisease: t.procedure
    .input(z.object({ disease: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationTargetTarget: t.procedure
    .input(z.object({ target: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTarget: t.procedure
    .input(
      z.string().meta({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateTargetExpression: t.procedure
    .input(z.object({ gene: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTargetExpression: t.procedure
    .input(z.string().meta({ examples: ['{"gene":["gene1", "gene2"]}\n'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateTargetTarget: t.procedure.input(z.object({ target: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicAssociation: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicAssociationFilter: t.procedure
    .input(
      z.object({
        target: z.string().exactOptional(),
        disease: z.string().exactOptional(),
        therapeutic_area: z.string().exactOptional(),
        datasource: z.string().exactOptional(),
        datatype: z.string().exactOptional(),
        pathway: z.string().exactOptional(),
        target_class: z.string().exactOptional(),
        uniprotkw: z.string().exactOptional(),
        direct: z.boolean().exactOptional(),
        datastructure: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        facets: z.boolean().default(false).exactOptional(),
        scorevalue_min: z.float32().default(0).exactOptional(),
        scorevalue_max: z.float32().exactOptional(),
        scorevalue_types: z.string().exactOptional(),
        size: z.number().exactOptional(),
        from: z.number().exactOptional(),
        format: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicAssociationFilter: t.procedure
    .input(z.string().meta({ examples: ['{"target":["target1", "target2"]}\n'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicEvidence: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPublicEvidence: t.procedure
    .input(z.string().meta({ examples: ['{"id":["id1", "id2"]}\n'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicEvidenceFilter: t.procedure
    .input(
      z.object({
        target: z.string().exactOptional(),
        disease: z.string().exactOptional(),
        'data source': z.string().exactOptional(),
        datatype: z.string().exactOptional(),
        pathway: z.string().exactOptional(),
        uniprotkw: z.string().exactOptional(),
        datastructure: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        scorevalue_min: z.float32().default(0).exactOptional(),
        scorevalue_max: z.float32().exactOptional(),
        sort: z.string().exactOptional(),
        size: z.number().exactOptional(),
        from: z.number().exactOptional(),
        format: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicEvidenceFilter: t.procedure
    .input(
      z
        .string()
        .meta({
          examples: [
            '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicSearch: t.procedure
    .input(
      z.object({
        q: z.string(),
        size: z.string().exactOptional(),
        from: z.string().exactOptional(),
        filter: z.string().exactOptional(),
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
