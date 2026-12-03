import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HotelFullDetailSchema, PaginationSchema, RatePlanSchema } from '../components'

const t = initTRPC.create()

export const hotelsRouter = t.router({
  getHotels: t.procedure
    .input(
      v.object({
        name: v.optional(v.object({})),
        starRating: v.optional(v.object({})),
        country: v.optional(v.object({})),
        start: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2021-05-20'] }))),
        end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2021-05-22'] }))),
        latitude: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
            v.metadata({ examples: [58.386186] }),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
            v.metadata({ examples: [-9.952549] }),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            v.metadata({ examples: [25000] }),
          ),
        ),
        hotelIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'] }),
              ),
            ),
            v.metadata({
              examples: [
                ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
              ],
            }),
          ),
        ),
        created: v.optional(v.object({})),
        updated: v.optional(v.object({})),
        size: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(300)), 25),
          v.metadata({ examples: [40] }),
        ),
        offset: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [25] })),
        sortBy: v.pipe(
          v.optional(v.string(), 'createdAt:desc'),
          v.metadata({ examples: ['name:asc,distance_m:desc'] }),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(HotelFullDetailSchema), pagination: PaginationSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelId: t.procedure
    .input(
      v.object({
        hotelId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        start: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2021-05-20'] }))),
        end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2021-05-22'] }))),
      }),
    )
    .output(HotelFullDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlans: t.procedure
    .input(
      v.object({
        hotelId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        updatedAt: v.optional(v.object({})),
        size: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(300)), 25),
          v.metadata({ examples: [40] }),
        ),
        offset: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [25] })),
        start: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-05-12'] }))),
        end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-05-12'] }))),
        roomId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          data: v.pipe(
            v.array(RatePlanSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          pagination: PaginationSchema,
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlansRatePlanId: t.procedure
    .input(
      v.object({
        hotelId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ratePlanId: v.pipe(v.number(), v.integer()),
        updatedAt: v.optional(v.object({})),
        size: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(300)), 25),
          v.metadata({ examples: [40] }),
        ),
        offset: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [25] })),
        start: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-05-12'] }))),
        end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-05-12'] }))),
        roomTypeId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] }),
          ),
        ),
      }),
    )
    .output(RatePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
