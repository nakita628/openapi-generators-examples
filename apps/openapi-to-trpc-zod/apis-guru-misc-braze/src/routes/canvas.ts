import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const canvasRouter = t.router({
  getCanvasDataSeries: t.procedure
    .input(
      z.object({
        canvas_id: z
          .string()
          .meta({ examples: ['{{canvas_id}}'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-05-30T23:59:59-5:00'] })
          .exactOptional(),
        starting_at: z
          .string()
          .meta({ examples: ['2018-05-28T23:59:59-5:00'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        include_variant_breakdown: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        include_step_breakdown: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        include_deleted_step_data: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDataSummary: t.procedure
    .input(
      z.object({
        canvas_id: z
          .string()
          .meta({ examples: ['{{canvas_id}}'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-05-30T23:59:59-5:00'] })
          .exactOptional(),
        starting_at: z
          .string()
          .meta({ examples: ['2018-05-28T23:59:59-5:00'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['5'] })
          .exactOptional(),
        include_variant_breakdown: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        include_step_breakdown: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        include_deleted_step_data: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDetails: t.procedure
    .input(
      z.object({
        canvas_id: z
          .string()
          .meta({ examples: ['{{canvas_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasList: t.procedure
    .input(
      z.object({
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        include_archived: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
        'last_edit.time[gt]': z
          .string()
          .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCanvasTriggerScheduleCreate: t.procedure
    .input(
      z.object({
        audience: z
          .object({
            AND: z
              .array(
                z.object({
                  custom_attribute: z
                    .object({
                      comparison: z
                        .string()
                        .meta({ examples: ['equals'] })
                        .exactOptional(),
                      custom_attribute_name: z
                        .string()
                        .meta({ examples: ['eye_color'] })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ examples: ['blue'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        broadcast: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        canvas_entry_properties: z.object({}).exactOptional(),
        canvas_id: z
          .string()
          .meta({ examples: ['canvas_identifier'] })
          .exactOptional(),
        recipients: z
          .array(
            z.object({
              canvas_entry_properties: z.object({}).exactOptional(),
              external_user_id: z
                .string()
                .meta({ examples: ['external_user_identifier'] })
                .exactOptional(),
              trigger_properties: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              user_alias: z
                .string()
                .meta({ examples: ['example_alias'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        schedule: z
          .object({
            at_optimal_time: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            in_local_time: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            time: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
