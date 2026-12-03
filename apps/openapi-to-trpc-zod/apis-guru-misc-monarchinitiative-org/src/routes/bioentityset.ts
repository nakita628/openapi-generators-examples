import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const bioentitysetRouter = t.router({
  getBioentitysetAssociations: t.procedure
    .input(
      z.object({
        subject: z.array(z.string()).exactOptional(),
        background: z.array(z.string()).exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetDescriptorCounts: t.procedure
    .input(
      z.object({
        subject: z.array(z.string()).exactOptional(),
        background: z.array(z.string()).exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetGraph: t.procedure
    .input(
      z.object({
        subject: z.array(z.string()).exactOptional(),
        background: z.array(z.string()).exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetHomologs: t.procedure
    .input(z.object({ subject: z.array(z.string()).exactOptional() }))
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetOverrepresentation: t.procedure
    .input(
      z.object({
        object_category: z.string().exactOptional(),
        subject: z.array(z.string()).exactOptional(),
        background: z.array(z.string()).exactOptional(),
        subject_category: z.string().default('gene').exactOptional(),
        max_p_value: z.string().default('0.05').exactOptional(),
        ontology: z.string().exactOptional(),
        taxon: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerAnatomy: t.procedure
    .input(
      z.object({
        subject: z.array(z.string()),
        slim: z.array(z.string()),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerFunction: t.procedure
    .input(
      z.object({
        relationship_type: z
          .enum(['involved_in', 'acts_upstream_of_or_within'])
          .default('acts_upstream_of_or_within')
          .exactOptional(),
        subject: z.array(z.string()),
        slim: z.array(z.string()),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerPhenotype: t.procedure
    .input(
      z.object({
        subject: z.array(z.string()),
        slim: z.array(z.string()),
        exclude_automatic_assertions: z.boolean().default(false).exactOptional(),
        rows: z.int().default(100).exactOptional(),
        start: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
