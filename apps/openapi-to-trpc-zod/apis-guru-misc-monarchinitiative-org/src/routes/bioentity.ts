import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityAnatomyIdGenesTaxid: t.procedure
    .input(
      z.object({
        taxid: z.string(),
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdModels: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdCases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModels: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModelsTaxon: t.procedure
    .input(
      z.object({
        taxon: z.string(),
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPathways: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(D2PAssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdTreatment: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        start: z.int().default(0).exactOptional(),
        rows: z.int().default(100).exactOptional(),
        evidence: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        relationship_type: z
          .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
          .default('involved_in')
          .exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        start: z.int().default(0).exactOptional(),
        rows: z.int().default(100).exactOptional(),
        evidence: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdTaxons: t.procedure
    .input(
      z.object({
        id: z.string(),
        start: z.int().default(0).exactOptional(),
        rows: z.int().default(100).exactOptional(),
        evidence: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdAnatomy: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdCases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdExpressionAnatomy: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdFunction: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdHomologs: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        homology_type: z.enum(['P', 'O', 'LDO']).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdInteractions: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdModels: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPathways: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdCases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdModels: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGotermIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        relationship_type: z
          .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
          .default('involved_in')
          .exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdCases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdAnatomy: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(NamedObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdCases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(D2PAssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGeneTaxidIds: t.procedure
    .input(
      z.object({
        taxid: z.string(),
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPathways: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdModels: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdVariants: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdParticipantIn: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdRoles: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdTreats: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdCases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdDiseases: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdModels: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPhenotypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPublications: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityId: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BioObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityIdAssociations: t.procedure
    .input(
      z.object({
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        direct_taxon: z.boolean().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityTypeId: t.procedure
    .input(
      z.object({
        type: z.enum([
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
        id: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        facet: z.boolean().default(false).exactOptional(),
        facet_fields: z.array(z.string()).exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        fetch_objects: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        slim: z.array(z.string()).exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.boolean().default(false).exactOptional(),
        get_association_counts: z.boolean().default(false).exactOptional(),
        distinct_counts: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
