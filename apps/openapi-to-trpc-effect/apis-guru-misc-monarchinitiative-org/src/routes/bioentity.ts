import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssociationResultsSchema,
  AssociationSchema,
  BioObjectSchema,
  D2PAssociationResultsSchema,
  NamedObjectSchema,
} from '../components'

const t = initTRPC.create()

export const bioentityRouter = t.router({
  getBioentityAnatomyIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityAnatomyIdGenesTaxid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxid: Schema.String,
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          association_type: Schema.Literals(['causal', 'non_causal', 'both']).pipe(
            Schema.withDecodingDefault(Effect.succeed('both')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModelsTaxon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxon: Schema.String,
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPathways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(D2PAssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdTreatment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          evidence: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          relationship_type: Schema.Literals([
            'involved_in',
            'involved_in_regulation_of',
            'acts_upstream_of_or_within',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('involved_in'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          evidence: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdTaxons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          evidence: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdAnatomy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          association_type: Schema.Literals(['causal', 'non_causal', 'both']).pipe(
            Schema.withDecodingDefault(Effect.succeed('both')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdExpressionAnatomy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdFunction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdHomologs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          homology_type: Schema.optionalKey(Schema.Literals(['P', 'O', 'LDO'])),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdInteractions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPathways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGotermIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relationship_type: Schema.Literals([
            'involved_in',
            'involved_in_regulation_of',
            'acts_upstream_of_or_within',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('involved_in'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdAnatomy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NamedObjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(D2PAssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGeneTaxidIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxid: Schema.String,
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPathways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdParticipantIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdTreats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdDiseases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPhenotypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BioObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          direct_taxon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          relation: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'gene',
            'variant',
            'genotype',
            'phenotype',
            'disease',
            'goterm',
            'pathway',
            'anatomy',
            'substance',
            'individual',
            'publication',
            'model',
            'case',
          ]),
          id: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facet: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facet_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fetch_objects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
          evidence: Schema.optionalKey(Schema.String),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          get_association_counts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          distinct_counts: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
