import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaSegmentDtoQueryResultSchema, MediaSegmentTypeSchema } from '../components'

const t = initTRPC.create()

export const MediaSegmentsRouter = t.router({
  getMediaSegmentsItemId: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        includeSegmentTypes: z.array(MediaSegmentTypeSchema).exactOptional(),
      }),
    )
    .output(MediaSegmentDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
