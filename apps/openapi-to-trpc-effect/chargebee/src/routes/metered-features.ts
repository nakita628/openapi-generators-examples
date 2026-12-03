import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MeterSchema } from '../components'

const t = initTRPC.create()

export const meteredFeaturesRouter = t.router({
  postMeteredFeaturesMeteredFeatureIdReactivateCommand: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'metered-feature-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meter: MeterSchema.annotate({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'metered-feature-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meter: MeterSchema.annotate({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeatures: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meter: MeterSchema.annotate({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdArchiveCommand: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'metered-feature-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meter: MeterSchema.annotate({
            description: 'Resource object representing the meter for the metered feature.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
