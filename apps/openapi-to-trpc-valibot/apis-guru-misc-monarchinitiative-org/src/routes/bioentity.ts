import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityAnatomyIdGenesTaxid: t.procedure
    .input(
      v.object({
        taxid: v.string(),
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdModels: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdCases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
        association_type: v.optional(v.picklist(['causal', 'non_causal', 'both']), 'both'),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModels: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModelsTaxon: t.procedure
    .input(
      v.object({
        taxon: v.string(),
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPathways: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(D2PAssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdTreatment: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        evidence: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
        relationship_type: v.optional(
          v.picklist(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within']),
          'involved_in',
        ),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        evidence: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdTaxons: t.procedure
    .input(
      v.object({
        id: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        evidence: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdAnatomy: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdCases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
        association_type: v.optional(v.picklist(['causal', 'non_causal', 'both']), 'both'),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdExpressionAnatomy: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdFunction: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdHomologs: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        homology_type: v.optional(v.picklist(['P', 'O', 'LDO'])),
        direct_taxon: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdInteractions: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdModels: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPathways: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdCases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdModels: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGotermIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        relationship_type: v.optional(
          v.picklist(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within']),
          'involved_in',
        ),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdCases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdAnatomy: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(NamedObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdCases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(D2PAssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGeneTaxidIds: t.procedure
    .input(
      v.object({
        taxid: v.string(),
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPathways: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdModels: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdVariants: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdParticipantIn: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdRoles: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdTreats: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdCases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdDiseases: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdModels: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPhenotypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPublications: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityId: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
      }),
    )
    .output(BioObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityIdAssociations: t.procedure
    .input(
      v.object({
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        taxon: v.optional(v.array(v.string())),
        direct_taxon: v.optional(v.boolean(), false),
        relation: v.optional(v.string()),
        sort: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityTypeId: t.procedure
    .input(
      v.object({
        type: v.picklist([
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
        id: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        facet: v.optional(v.boolean(), false),
        facet_fields: v.optional(v.array(v.string())),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        fetch_objects: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        slim: v.optional(v.array(v.string())),
        evidence: v.optional(v.string()),
        direct: v.optional(v.boolean(), false),
        get_association_counts: v.optional(v.boolean(), false),
        distinct_counts: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
