import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        country: CountrySchema.meta({
          description: "The collaborative catalog's country.",
        }).exactOptional(),
        filters: CollaborativeCatalogFiltersSchema.meta({
          description: 'Product filters for the collaborative catalog.',
        }),
        locale: CatalogsLocaleSchema.meta({
          description: "The collaborative catalog's locale.",
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name associated to the collaborative catalog.',
            examples: ['My RMN Catalog'],
          }),
        parent_catalog_id: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description: 'Parent retail catalog ID. Must reference an existing retail catalog.',
            examples: ['864344156814050111'],
          }),
      }),
    )
    .output(CollaborativeCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
