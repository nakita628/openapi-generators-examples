import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MediaSegmentDtoQueryResultSchema, MediaSegmentTypeSchema } from '../components'

const t = initTRPC.create()

export const MediaSegmentsRouter = t.router({
  getMediaSegmentsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          includeSegmentTypes: Schema.optionalKey(Schema.Array(MediaSegmentTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaSegmentDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
