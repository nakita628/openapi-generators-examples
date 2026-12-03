import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const iconsRouter = t.router({
  getIconsSetTimeOfDayFirst: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set: Schema.String,
          timeOfDay: Schema.String,
          first: Schema.String,
          size: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['small', 'medium', 'large']),
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(10),
                Schema.isLessThanOrEqualTo(500),
              ),
            ]),
          ),
          fontsize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(24),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIconsSetTimeOfDayFirstSecond: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set: Schema.String,
          timeOfDay: Schema.String,
          first: Schema.String,
          second: Schema.String,
          size: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['small', 'medium', 'large']),
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(10),
                Schema.isLessThanOrEqualTo(500),
              ),
            ]),
          ),
          fontsize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(24),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIcons: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            '@context': Schema.optionalKey(JsonLdContextSchema),
            icons: Schema.Record(
              Schema.String,
              Schema.StructWithRest(Schema.Struct({ description: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['@context', 'icons'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
