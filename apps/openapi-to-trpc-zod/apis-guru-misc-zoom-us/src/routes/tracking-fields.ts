import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const trackingFieldsRouter = t.router({
  getTrackingFields: t.procedure
    .output(
      z
        .object({
          total_records: z
            .int()
            .meta({ description: 'The number of all records available across pages' })
            .exactOptional(),
          tracking_fields: z
            .array(
              z.intersection(
                z.object({
                  id: z.string().meta({ description: 'ID of Tracking Field' }).exactOptional(),
                }),
                z
                  .object({
                    field: z
                      .string()
                      .meta({ description: 'Label/ Name for the tracking field.' })
                      .exactOptional(),
                    recommended_values: z
                      .array(z.string())
                      .meta({ description: 'Array of recommended values' })
                      .exactOptional(),
                    required: z
                      .boolean()
                      .meta({ description: 'Tracking Field Required' })
                      .exactOptional(),
                    visible: z
                      .boolean()
                      .meta({ description: 'Tracking Field Visible' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Tracking Field' }),
              ),
            )
            .meta({ description: 'Array of Tracking Fields' })
            .exactOptional(),
        })
        .meta({ description: 'Tracking Field List' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingFields: t.procedure
    .input(
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .array(z.string())
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    )
    .output(
      z.intersection(
        z.object({ id: z.string().meta({ description: 'Tracking Field ID' }).exactOptional() }),
        z
          .object({
            field: z
              .string()
              .meta({ description: 'Label/ Name for the tracking field.' })
              .exactOptional(),
            recommended_values: z
              .array(z.string())
              .meta({ description: 'Array of recommended values' })
              .exactOptional(),
            required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
            visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
          })
          .meta({ description: 'Tracking Field' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingFieldsFieldId: t.procedure
    .input(z.object({ fieldId: z.string() }))
    .output(
      z.intersection(
        z.object({ id: z.string().meta({ description: 'Tracking Field ID' }).exactOptional() }),
        z
          .object({
            field: z
              .string()
              .meta({ description: 'Label/ Name for the tracking field.' })
              .exactOptional(),
            recommended_values: z
              .array(z.string())
              .meta({ description: 'Array of recommended values' })
              .exactOptional(),
            required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
            visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
          })
          .meta({ description: 'Tracking Field' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingFieldsFieldId: t.procedure.input(z.object({ fieldId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTrackingFieldsFieldId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        field: z
          .string()
          .meta({ description: 'Label/ Name for the tracking field.' })
          .exactOptional(),
        recommended_values: z
          .array(z.string())
          .meta({ description: 'Array of recommended values' })
          .exactOptional(),
        required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
        visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
