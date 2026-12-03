import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, RecordingSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordings: t.procedure
    .input(
      z.object({
        'filter[conference_id]': z
          .string()
          .meta({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })
          .exactOptional(),
        'filter[created_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RecordingSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: RecordingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
