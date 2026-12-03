import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ontolRouter = t.router({
  getOntolIdentifier: t.procedure.input(v.object({ label: v.array(v.string()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOntolIdentifier: t.procedure.input(v.object({ label: v.array(v.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon: t.procedure
    .input(
      v.object({
        subject_category: v.string(),
        object_category: v.string(),
        subject_taxon: v.string(),
        evidence: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntolLabeler: t.procedure.input(v.object({ id: v.array(v.string()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntolSubgraphOntologyNode: t.procedure
    .input(
      v.object({
        node: v.string(),
        ontology: v.string(),
        cnode: v.optional(v.array(v.string())),
        include_ancestors: v.optional(v.boolean(), true),
        include_descendants: v.optional(v.boolean()),
        relation: v.optional(v.array(v.string()), ['subClassOf', 'BFO:0000050']),
        include_meta: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOntolSubgraphOntologyNode: t.procedure
    .input(
      v.object({
        node: v.string(),
        ontology: v.string(),
        cnode: v.optional(v.array(v.string())),
        include_ancestors: v.optional(v.boolean(), true),
        include_descendants: v.optional(v.boolean()),
        relation: v.optional(v.array(v.string()), ['subClassOf', 'BFO:0000050']),
        include_meta: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
