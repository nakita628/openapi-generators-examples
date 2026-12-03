import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const trackingFieldsRouter = t.router({
  getTrackingFields: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of all records available across pages',
            }),
          ),
          tracking_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'ID of Tracking Field' }),
                  ),
                }).fields,
                ...Schema.Struct({
                  field: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
                  ),
                  recommended_values: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Array of recommended values',
                    }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
                  ),
                  visible: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
                  ),
                }).annotate({ description: 'Tracking Field' }).fields,
              }),
            ).annotate({ description: 'Array of Tracking Fields' }),
          ),
        }).annotate({ description: 'Tracking Field List' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
          ),
        }).annotate({ description: 'Tracking Field' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking Field ID' })),
          }).fields,
          ...Schema.Struct({
            field: Schema.optionalKey(
              Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
            ),
            required: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
            ),
            visible: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
            ),
          }).annotate({ description: 'Tracking Field' }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingFieldsFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking Field ID' })),
          }).fields,
          ...Schema.Struct({
            field: Schema.optionalKey(
              Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
            ),
            required: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
            ),
            visible: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
            ),
          }).annotate({ description: 'Tracking Field' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingFieldsFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
