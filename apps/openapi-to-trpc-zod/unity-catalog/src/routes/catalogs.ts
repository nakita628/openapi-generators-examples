import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page_token: z.string().exactOptional(),
        max_results: z.int32().max(1000).exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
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
    .input(
      z.object({ name: z.string(), include_browse: z.boolean().default(false).exactOptional() }),
    )
    .output(CatalogInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsName: t.procedure
    .input(z.object({ name: z.string(), force: z.boolean().exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        owner: z
          .string()
          .meta({ description: 'Username of the new owner. The user must already exist.' })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'User-provided free-form text description.' })
          .exactOptional(),
        properties: SecurablePropertiesMapSchema.exactOptional(),
        new_name: z.string().meta({ description: 'New name for the catalog.' }).exactOptional(),
      }),
    )
    .output(CatalogInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
