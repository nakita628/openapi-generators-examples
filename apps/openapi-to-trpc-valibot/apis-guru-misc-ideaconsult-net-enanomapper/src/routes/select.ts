import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SolrResponseSchema } from '../components'

const t = initTRPC.create()

export const selectRouter = t.router({
  getSelect: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        fq: v.optional(v.string()),
        fl: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer())),
        rows: v.optional(v.pipe(v.number(), v.integer())),
        wt: v.optional(v.picklist(['json', 'xml', 'csv']), 'xml'),
      }),
    )
    .output(SolrResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelect: t.procedure
    .input(
      v.object({
        wt: v.optional(v.picklist(['json', 'xml']), 'xml'),
        facet: v.optional(v.object({})),
        params: v.optional(
          v.partial(v.object({ fl: v.array(v.string()), rows: v.pipe(v.number(), v.integer()) })),
        ),
      }),
    )
    .output(SolrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
