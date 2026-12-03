import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  ListCatalogsResponseSchema,
  SecurablePropertiesMapSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure
    .input(
      v.object({
        page_token: v.optional(v.string()),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        include_browse: v.optional(v.boolean(), false),
      }),
    )
    .output(ListCatalogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(CreateCatalogSchema)
    .output(CatalogInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsName: t.procedure
    .input(v.object({ name: v.string(), include_browse: v.optional(v.boolean(), false) }))
    .output(CatalogInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsName: t.procedure
    .input(v.object({ name: v.string(), force: v.optional(v.boolean()) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        properties: v.optional(SecurablePropertiesMapSchema),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the catalog.'))),
      }),
    )
    .output(CatalogInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
