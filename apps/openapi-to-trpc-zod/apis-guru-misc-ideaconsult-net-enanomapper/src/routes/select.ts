import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SolrResponseSchema } from '../components'

const t = initTRPC.create()

export const selectRouter = t.router({
  getSelect: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        fq: z.string().exactOptional(),
        fl: z.string().exactOptional(),
        start: z.int().exactOptional(),
        rows: z.int().exactOptional(),
        wt: z.enum(['json', 'xml', 'csv']).default('xml').exactOptional(),
      }),
    )
    .output(SolrResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelect: t.procedure
    .input(
      z.object({
        wt: z.enum(['json', 'xml']).default('xml').exactOptional(),
        facet: z.object({}).exactOptional(),
        params: z
          .object({ fl: z.array(z.string()).exactOptional(), rows: z.int().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(SolrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
