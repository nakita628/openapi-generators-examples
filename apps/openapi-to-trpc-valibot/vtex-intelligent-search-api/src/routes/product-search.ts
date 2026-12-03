import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductSearchSchema } from '../components'

const t = initTRPC.create()

export const productSearchRouter = t.router({
  getProductSearchFacets: t.procedure
    .input(
      v.object({
        facets: v.optional(v.nullable(v.string()), '/'),
        query: v.optional(v.string()),
        simulationBehavior: v.optional(
          v.nullable(v.picklist(['default', 'skip', 'only1P'])),
          'default',
        ),
        count: v.optional(v.nullable(v.number()), 24),
        page: v.optional(v.nullable(v.number()), 1),
        sort: v.optional(
          v.nullable(
            v.picklist([
              'price:desc',
              'price:asc',
              'orders:desc',
              'name:desc',
              'name:asc',
              'release:desc',
              'discount:desc',
            ]),
          ),
        ),
        locale: v.optional(v.nullable(v.string())),
        hideUnavailableItems: v.optional(v.boolean(), false),
      }),
    )
    .output(ProductSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
