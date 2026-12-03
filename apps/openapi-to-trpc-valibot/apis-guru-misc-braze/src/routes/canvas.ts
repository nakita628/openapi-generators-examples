import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const canvasRouter = t.router({
  getCanvasDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          canvas_id: v.pipe(v.string(), v.metadata({ examples: ['{{canvas_id}}'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-30T23:59:59-5:00'] })),
          starting_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-28T23:59:59-5:00'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          include_variant_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          include_step_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          include_deleted_step_data: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDataSummary: t.procedure
    .input(
      v.partial(
        v.object({
          canvas_id: v.pipe(v.string(), v.metadata({ examples: ['{{canvas_id}}'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-30T23:59:59-5:00'] })),
          starting_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-28T23:59:59-5:00'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
          include_variant_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          include_step_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          include_deleted_step_data: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDetails: t.procedure
    .input(
      v.partial(
        v.object({
          canvas_id: v.pipe(v.string(), v.metadata({ examples: ['{{canvas_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasList: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          include_archived: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
          'last_edit.time[gt]': v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCanvasTriggerScheduleCreate: t.procedure
    .input(
      v.partial(
        v.object({
          audience: v.partial(
            v.object({
              AND: v.array(
                v.partial(
                  v.object({
                    custom_attribute: v.partial(
                      v.object({
                        comparison: v.pipe(v.string(), v.metadata({ examples: ['equals'] })),
                        custom_attribute_name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['eye_color'] }),
                        ),
                        value: v.pipe(v.string(), v.metadata({ examples: ['blue'] })),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          broadcast: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          canvas_entry_properties: v.partial(v.object({})),
          canvas_id: v.pipe(v.string(), v.metadata({ examples: ['canvas_identifier'] })),
          recipients: v.array(
            v.partial(
              v.object({
                canvas_entry_properties: v.partial(v.object({})),
                external_user_id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['external_user_identifier'] }),
                ),
                trigger_properties: v.pipe(v.string(), v.metadata({ examples: [''] })),
                user_alias: v.pipe(v.string(), v.metadata({ examples: ['example_alias'] })),
              }),
            ),
          ),
          schedule: v.partial(
            v.object({
              at_optimal_time: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              in_local_time: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              time: v.pipe(v.string(), v.metadata({ examples: [''] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
