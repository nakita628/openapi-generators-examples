import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const associationRouter = t.router({
  getAssociationBetweenSubjectObject: t.procedure
    .input(
      z.object({
        object: z.string(),
        subject: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategory: t.procedure
    .input(
      z.object({
        subject_category: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategoryObjectCategory: t.procedure
    .input(
      z.object({
        object_category: z.string(),
        subject_category: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFromSubject: t.procedure
    .input(
      z.object({
        subject: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationToObject: t.procedure
    .input(
      z.object({
        object: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationTypeAssociationType: t.procedure
    .input(
      z.object({
        association_type: z.string(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.boolean().default(false).exactOptional(),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        use_compact_associations: z.boolean().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
