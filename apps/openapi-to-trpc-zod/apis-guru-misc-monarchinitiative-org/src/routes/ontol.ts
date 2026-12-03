import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ontolRouter = t.router({
  getOntolIdentifier: t.procedure.input(z.object({ label: z.array(z.string()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOntolIdentifier: t.procedure.input(z.object({ label: z.array(z.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon: t.procedure
    .input(
      z.object({
        subject_category: z.string(),
        object_category: z.string(),
        subject_taxon: z.string(),
        evidence: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntolLabeler: t.procedure.input(z.object({ id: z.array(z.string()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntolSubgraphOntologyNode: t.procedure
    .input(
      z.object({
        node: z.string(),
        ontology: z.string(),
        cnode: z.array(z.string()).exactOptional(),
        include_ancestors: z.boolean().default(true).exactOptional(),
        include_descendants: z.boolean().exactOptional(),
        relation: z.array(z.string()).default(['subClassOf', 'BFO:0000050']).exactOptional(),
        include_meta: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOntolSubgraphOntologyNode: t.procedure
    .input(
      z.object({
        node: z.string(),
        ontology: z.string(),
        cnode: z.array(z.string()).exactOptional(),
        include_ancestors: z.boolean().default(true).exactOptional(),
        include_descendants: z.boolean().exactOptional(),
        relation: z.array(z.string()).default(['subClassOf', 'BFO:0000050']).exactOptional(),
        include_meta: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
