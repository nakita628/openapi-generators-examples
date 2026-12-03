import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatalogsLocaleSchema,
  CollaborativeCatalogFiltersSchema,
  CollaborativeCatalogSchema,
  CountrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborativeCatalogsRouter = t.router({
  postCollaborativeCatalogs: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        country: v.optional(
          v.pipe(CountrySchema, v.description("The collaborative catalog's country.")),
        ),
        filters: v.pipe(
          CollaborativeCatalogFiltersSchema,
          v.description('Product filters for the collaborative catalog.'),
        ),
        locale: v.optional(
          v.pipe(CatalogsLocaleSchema, v.description("The collaborative catalog's locale.")),
        ),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name associated to the collaborative catalog.'),
          v.metadata({ examples: ['My RMN Catalog'] }),
        ),
        parent_catalog_id: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description('Parent retail catalog ID. Must reference an existing retail catalog.'),
          v.metadata({ examples: ['864344156814050111'] }),
        ),
      }),
    )
    .output(CollaborativeCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
