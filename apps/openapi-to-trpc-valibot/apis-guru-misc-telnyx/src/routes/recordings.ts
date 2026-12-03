import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationMetaSchema, RecordingSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordings: t.procedure
    .input(
      v.object({
        'filter[conference_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })),
        ),
        'filter[created_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[created_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecordingSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: RecordingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
