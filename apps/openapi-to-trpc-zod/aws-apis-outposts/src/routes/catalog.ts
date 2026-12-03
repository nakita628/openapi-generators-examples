import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogItemClassSchema,
  FamilySchema,
  GetCatalogItemOutputSchema,
  ListCatalogItemsOutputSchema,
  SupportedStorageEnumSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogItemCatalogItemId: t.procedure
    .input(
      z.object({
        CatalogItemId: z
          .string()
          .regex(/OR-[A-Z0-9]{7}/)
          .min(1)
          .max(10),
      }),
    )
    .output(GetCatalogItemOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogItems: t.procedure
    .input(
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        ItemClassFilter: z.array(CatalogItemClassSchema).exactOptional(),
        SupportedStorageFilter: z.array(SupportedStorageEnumSchema).exactOptional(),
        EC2FamilyFilter: z.array(FamilySchema).exactOptional(),
      }),
    )
    .output(ListCatalogItemsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
