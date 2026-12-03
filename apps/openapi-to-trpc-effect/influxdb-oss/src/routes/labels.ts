import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LabelCreateRequestSchema, LabelResponseSchema, LabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(Schema.toStandardSchemaV1(LabelCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsLabelID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsLabelID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({
                description:
                  'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
              }),
            ).annotate({
              jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
