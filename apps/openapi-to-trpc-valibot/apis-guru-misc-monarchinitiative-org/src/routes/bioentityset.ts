import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const bioentitysetRouter = t.router({
  getBioentitysetAssociations: t.procedure
    .input(
      v.partial(
        v.object({
          subject: v.array(v.string()),
          background: v.array(v.string()),
          object_category: v.string(),
          object_slim: v.string(),
        }),
      ),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetDescriptorCounts: t.procedure
    .input(
      v.partial(
        v.object({
          subject: v.array(v.string()),
          background: v.array(v.string()),
          object_category: v.string(),
          object_slim: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetGraph: t.procedure
    .input(
      v.partial(
        v.object({
          subject: v.array(v.string()),
          background: v.array(v.string()),
          object_category: v.string(),
          object_slim: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetHomologs: t.procedure
    .input(v.partial(v.object({ subject: v.array(v.string()) })))
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetOverrepresentation: t.procedure
    .input(
      v.object({
        object_category: v.optional(v.string()),
        subject: v.optional(v.array(v.string())),
        background: v.optional(v.array(v.string())),
        subject_category: v.optional(v.string(), 'gene'),
        max_p_value: v.optional(v.string(), '0.05'),
        ontology: v.optional(v.string()),
        taxon: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerAnatomy: t.procedure
    .input(
      v.object({
        subject: v.array(v.string()),
        slim: v.array(v.string()),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerFunction: t.procedure
    .input(
      v.object({
        relationship_type: v.optional(
          v.picklist(['involved_in', 'acts_upstream_of_or_within']),
          'acts_upstream_of_or_within',
        ),
        subject: v.array(v.string()),
        slim: v.array(v.string()),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerPhenotype: t.procedure
    .input(
      v.object({
        subject: v.array(v.string()),
        slim: v.array(v.string()),
        exclude_automatic_assertions: v.optional(v.boolean(), false),
        rows: v.optional(v.pipe(v.number(), v.integer()), 100),
        start: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
