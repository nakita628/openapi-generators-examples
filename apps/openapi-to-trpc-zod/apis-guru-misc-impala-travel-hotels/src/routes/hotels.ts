import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HotelFullDetailSchema, PaginationSchema, RatePlanSchema } from '../components'

const t = initTRPC.create()

export const hotelsRouter = t.router({
  getHotels: t.procedure
    .input(
      z.object({
        name: z.object({}).exactOptional(),
        starRating: z.object({}).exactOptional(),
        country: z.object({}).exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2021-05-20'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-05-22'] })
          .exactOptional(),
        latitude: z
          .number()
          .min(-90)
          .max(90)
          .meta({ examples: [58.386186] })
          .exactOptional(),
        longitude: z
          .number()
          .min(-180)
          .max(180)
          .meta({ examples: [-9.952549] })
          .exactOptional(),
        radius: z
          .int32()
          .min(0)
          .meta({ examples: [25000] })
          .exactOptional(),
        hotelIds: z
          .array(z.string().meta({ examples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'] }))
          .meta({
            examples: [
              ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
            ],
          })
          .exactOptional(),
        created: z.object({}).exactOptional(),
        updated: z.object({}).exactOptional(),
        size: z
          .number()
          .min(1)
          .max(300)
          .default(25)
          .meta({ examples: [40] })
          .exactOptional(),
        offset: z
          .number()
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
        sortBy: z
          .string()
          .default('createdAt:desc')
          .meta({ examples: ['name:asc,distance_m:desc'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(HotelFullDetailSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelId: t.procedure
    .input(
      z.object({
        hotelId: z.uuid(),
        start: z
          .string()
          .meta({ examples: ['2021-05-20'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-05-22'] })
          .exactOptional(),
      }),
    )
    .output(HotelFullDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlans: t.procedure
    .input(
      z.object({
        hotelId: z.uuid(),
        updatedAt: z.object({}).exactOptional(),
        size: z
          .number()
          .min(1)
          .max(300)
          .default(25)
          .meta({ examples: [40] })
          .exactOptional(),
        offset: z
          .number()
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        roomId: z
          .uuid()
          .meta({ examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(RatePlanSchema).refine((val) => new Set(val).size === val.length),
          pagination: PaginationSchema,
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlansRatePlanId: t.procedure
    .input(
      z.object({
        hotelId: z.uuid(),
        ratePlanId: z.int(),
        updatedAt: z.object({}).exactOptional(),
        size: z
          .number()
          .min(1)
          .max(300)
          .default(25)
          .meta({ examples: [40] })
          .exactOptional(),
        offset: z
          .number()
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        roomTypeId: z
          .uuid()
          .meta({ examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] })
          .exactOptional(),
      }),
    )
    .output(RatePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
