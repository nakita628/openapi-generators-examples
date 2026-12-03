import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConceptSchema } from '../components'

const t = initTRPC.create()

export const nameRouter = t.router({
  getNameConceptTypeSpecificConceptJson: t.procedure
    .input(
      z.object({
        'concept-type': z.enum(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
        'specific-concept': z.string(),
        fields: z
          .enum([
            'all',
            'pages',
            'ticker_symbol',
            'links',
            'taxonomy',
            'combinations',
            'geocodes',
            'article_list',
            'scope_notes',
            'search_api_query',
          ])
          .exactOptional(),
        query: z.string(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ConceptSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
