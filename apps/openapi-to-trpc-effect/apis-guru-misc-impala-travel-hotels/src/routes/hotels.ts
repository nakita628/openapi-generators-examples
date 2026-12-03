import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { HotelFullDetailSchema, PaginationSchema, RatePlanSchema } from '../components'

const t = initTRPC.create()

export const hotelsRouter = t.router({
  getHotels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Struct({})),
          starRating: Schema.optionalKey(Schema.Struct({})),
          country: Schema.optionalKey(Schema.Struct({})),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
          latitude: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-90),
              Schema.isLessThanOrEqualTo(90),
            ).annotate({ jsonSchemaExamples: [58.386186] }),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-180),
              Schema.isLessThanOrEqualTo(180),
            ).annotate({ jsonSchemaExamples: [-9.952549] }),
          ),
          radius: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [25000],
            }),
          ),
          hotelIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'],
              }),
            ).annotate({
              jsonSchemaExamples: [
                ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
              ],
            }),
          ),
          created: Schema.optionalKey(Schema.Struct({})),
          updated: Schema.optionalKey(Schema.Struct({})),
          size: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(300),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [25],
          }),
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('createdAt:desc')),
          ).annotate({ jsonSchemaExamples: ['name:asc,distance_m:desc'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(HotelFullDetailSchema)),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hotelId: Schema.String.check(Schema.isUUID()),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HotelFullDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hotelId: Schema.String.check(Schema.isUUID()),
          updatedAt: Schema.optionalKey(Schema.Struct({})),
          size: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(300),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [25],
          }),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          roomId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(RatePlanSchema).check(Schema.isUnique()),
          pagination: PaginationSchema,
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlansRatePlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hotelId: Schema.String.check(Schema.isUUID()),
          ratePlanId: Schema.Number.check(Schema.isInt()),
          updatedAt: Schema.optionalKey(Schema.Struct({})),
          size: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(300),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [25],
          }),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          roomTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RatePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
