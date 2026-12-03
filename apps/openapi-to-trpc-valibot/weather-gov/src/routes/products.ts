import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          location: v.array(v.string()),
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          office: v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}$/))),
          wmoid: v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}\d{2}$/))),
          type: v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        }),
      ),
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
    .input(v.object({ productId: v.string() }))
    .output(TextProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeId: t.procedure
    .input(v.object({ typeId: v.string() }))
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocations: t.procedure
    .input(v.object({ typeId: v.string() }))
    .output(TextProductLocationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocationsLocationIdTypes: t.procedure
    .input(v.object({ locationId: v.string() }))
    .output(TextProductTypeCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationId: t.procedure
    .input(v.object({ typeId: v.string(), locationId: v.string() }))
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationIdLatest: t.procedure
    .input(v.object({ typeId: v.string(), locationId: v.string() }))
    .output(TextProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
