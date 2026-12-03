import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DealersResponseSchema } from '../components'

const t = initTRPC.create()

export const dealersRouter = t.router({
  getDealersCar: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.int32().min(0).max(7000).exactOptional(),
        rows: z.int32().min(0).default(10).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.boolean().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersCarUk: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.int32().min(0).max(7000).exactOptional(),
        rows: z.int32().min(0).default(10).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        county: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.boolean().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersHeavyEquipment: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.int32().min(0).max(7000).exactOptional(),
        rows: z.int32().min(0).default(10).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.boolean().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersMotorcycle: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.int32().min(0).max(7000).exactOptional(),
        rows: z.int32().min(0).default(10).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.boolean().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersRv: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.int32().min(0).max(7000).exactOptional(),
        rows: z.int32().min(0).default(10).exactOptional(),
        start: z.int32().min(0).default(0).exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.boolean().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
