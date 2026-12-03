import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const associationRouter = t.router({
  getAssociationBetweenSubjectObject: t.procedure
    .input(
      v.object({
        object: v.string(),
        subject: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        evidence: v.optional(v.string()),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategory: t.procedure
    .input(
      v.object({
        subject_category: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        evidence: v.optional(v.string()),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        subject_taxon: v.optional(v.string()),
        object_taxon: v.optional(v.string()),
        relation: v.optional(v.string()),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategoryObjectCategory: t.procedure
    .input(
      v.object({
        object_category: v.string(),
        subject_category: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        evidence: v.optional(v.string()),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        subject: v.optional(v.string()),
        object: v.optional(v.string()),
        subject_taxon: v.optional(v.string()),
        object_taxon: v.optional(v.string()),
        relation: v.optional(v.string()),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFromSubject: t.procedure
    .input(
      v.object({
        subject: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        evidence: v.optional(v.string()),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        object_taxon: v.optional(v.string()),
        relation: v.optional(v.string()),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationToObject: t.procedure
    .input(
      v.object({
        object: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        evidence: v.optional(v.string()),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationTypeAssociationType: t.procedure
    .input(
      v.object({
        association_type: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
        evidence: v.optional(v.string()),
        unselect_evidence: v.optional(v.boolean(), false),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        use_compact_associations: v.optional(v.boolean(), false),
        subject: v.optional(v.string()),
        object: v.optional(v.string()),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
