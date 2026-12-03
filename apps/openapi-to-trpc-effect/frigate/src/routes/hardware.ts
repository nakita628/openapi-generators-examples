import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DetectionHardwareSchema, HwaccelRecommendationSchema } from '../components'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardwareProbe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DetectionHardwareSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHwaccel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detector: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          codecs: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HwaccelRecommendationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
