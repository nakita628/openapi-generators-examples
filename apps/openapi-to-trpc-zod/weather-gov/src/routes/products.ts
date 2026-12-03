import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TextProductCollectionSchema,
  TextProductLocationCollectionSchema,
  TextProductSchema,
  TextProductTypeCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      z.object({
        location: z.array(z.string()).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        office: z.array(z.string().regex(/^[A-Z]{4}$/)).exactOptional(),
        wmoid: z.array(z.string().regex(/^[A-Z]{4}\d{2}$/)).exactOptional(),
        type: z.array(z.string().regex(/^\w{3}$/)).exactOptional(),
        limit: z.int().min(1).max(500).exactOptional(),
      }),
    )
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocations: t.procedure.output(TextProductLocationCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsTypes: t.procedure.output(TextProductTypeCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsProductId: t.procedure
    .input(z.object({ productId: z.string() }))
    .output(TextProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeId: t.procedure
    .input(z.object({ typeId: z.string() }))
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocations: t.procedure
    .input(z.object({ typeId: z.string() }))
    .output(TextProductLocationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocationsLocationIdTypes: t.procedure
    .input(z.object({ locationId: z.string() }))
    .output(TextProductTypeCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationId: t.procedure
    .input(z.object({ typeId: z.string(), locationId: z.string() }))
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationIdLatest: t.procedure
    .input(z.object({ typeId: z.string(), locationId: z.string() }))
    .output(TextProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
