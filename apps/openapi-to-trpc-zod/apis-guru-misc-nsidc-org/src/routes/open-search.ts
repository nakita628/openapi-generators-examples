import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const OpenSearchRouter = t.router({
  getOpenSearch: t.procedure
    .input(
      z.object({
        searchTerms: z.string().exactOptional(),
        count: z.int().default(25).exactOptional(),
        startIndex: z.int().default(1).exactOptional(),
        spatial: z.string().default('-180.0,-90.0,180.0,90.0').exactOptional(),
        sortKeys: z
          .enum([
            'score,,desc',
            'spatial_area,,asc',
            'spatial_area,,desc',
            'temporal_duration,,asc',
            'temporal_duration,,desc',
            'updated,,desc',
          ])
          .default('score,,desc')
          .exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        facetFilters: z.string().exactOptional(),
        source: z.enum(['NSIDC', 'ADE']).default('NSIDC').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
