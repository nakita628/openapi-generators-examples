import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateStreamMarkerBodySchema,
  CreateStreamMarkerResponseSchema,
  GetFollowedStreamsResponseSchema,
  GetStreamKeyResponseSchema,
  GetStreamMarkersResponseSchema,
  GetStreamTagsResponseSchema,
  GetStreamsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsKey: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetStreamKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      v.partial(
        v.object({
          user_id: v.array(v.string()),
          user_login: v.array(v.string()),
          game_id: v.array(v.string()),
          type: v.picklist(['all', 'live']),
          language: v.array(v.string()),
          first: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          before: v.string(),
          after: v.string(),
        }),
      ),
    )
    .output(GetStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsFollowed: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetFollowedStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsMarkers: t.procedure
    .input(
      v.partial(
        v.object({
          user_id: v.string(),
          video_id: v.string(),
          first: v.string(),
          before: v.string(),
          after: v.string(),
        }),
      ),
    )
    .output(GetStreamMarkersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsMarkers: t.procedure
    .input(CreateStreamMarkerBodySchema)
    .output(CreateStreamMarkerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsTags: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetStreamTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
