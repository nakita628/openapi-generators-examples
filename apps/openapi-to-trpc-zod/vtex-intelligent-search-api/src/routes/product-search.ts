import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductSearchSchema } from '../components'

const t = initTRPC.create()

export const productSearchRouter = t.router({
  getProductSearchFacets: t.procedure
    .input(
      z.object({
        facets: z.string().nullable().default('/'),
        query: z.string().exactOptional(),
        simulationBehavior: z
          .enum(['default', 'skip', 'only1P'])
          .nullable()
          .default('default')
          .exactOptional(),
        count: z.number().nullable().default(24).exactOptional(),
        page: z.number().nullable().default(1).exactOptional(),
        sort: z
          .enum([
            'price:desc',
            'price:asc',
            'orders:desc',
            'name:desc',
            'name:asc',
            'release:desc',
            'discount:desc',
          ])
          .nullable()
          .exactOptional(),
        locale: z.string().nullable().exactOptional(),
        hideUnavailableItems: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ProductSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
