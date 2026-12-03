import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cameraRouter = t.router({
  putCameraCameraNameSetFeatureSubCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          feature: Schema.String,
          sub_command: Schema.Union([Schema.String, Schema.Null]),
          value: Schema.String.annotate({ description: 'The value to set for the feature' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCameraCameraNameSetFeature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          feature: Schema.String,
          sub_command: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          value: Schema.String.annotate({ description: 'The value to set for the feature' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
