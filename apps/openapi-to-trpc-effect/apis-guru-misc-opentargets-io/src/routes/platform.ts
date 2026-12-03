import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatformDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformDocsSwaggerUi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateBesthitsearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateDisease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateDiseaseDisease: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ disease: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateDrugDRUGID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ drug_id: Schema.String, DRUG_ID: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateEcoECOID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ECO_ID: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateEnrichmentTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateQuicksearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateRelation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"subject":["gene1", "gene2"]}\n'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationDiseaseDisease: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ disease: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationTargetTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateTargetExpression: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ gene: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTargetExpression: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"gene":["gene1", "gene2"]}\n'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateTargetTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicAssociationFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.optionalKey(Schema.String),
          disease: Schema.optionalKey(Schema.String),
          therapeutic_area: Schema.optionalKey(Schema.String),
          datasource: Schema.optionalKey(Schema.String),
          datatype: Schema.optionalKey(Schema.String),
          pathway: Schema.optionalKey(Schema.String),
          target_class: Schema.optionalKey(Schema.String),
          uniprotkw: Schema.optionalKey(Schema.String),
          direct: Schema.optionalKey(Schema.Boolean),
          datastructure: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          facets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          scorevalue_min: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          scorevalue_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          scorevalue_types: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number),
          from: Schema.optionalKey(Schema.Number),
          format: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicAssociationFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"target":["target1", "target2"]}\n'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicEvidence: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicEvidence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"id":["id1", "id2"]}\n'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicEvidenceFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.optionalKey(Schema.String),
          disease: Schema.optionalKey(Schema.String),
          'data source': Schema.optionalKey(Schema.String),
          datatype: Schema.optionalKey(Schema.String),
          pathway: Schema.optionalKey(Schema.String),
          uniprotkw: Schema.optionalKey(Schema.String),
          datastructure: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          scorevalue_min: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          scorevalue_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number),
          from: Schema.optionalKey(Schema.Number),
          format: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicEvidenceFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          size: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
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
