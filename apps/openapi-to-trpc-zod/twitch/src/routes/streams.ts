import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetStreamKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      z.object({
        user_id: z.array(z.string()).exactOptional(),
        user_login: z.array(z.string()).exactOptional(),
        game_id: z.array(z.string()).exactOptional(),
        type: z.enum(['all', 'live']).exactOptional(),
        language: z.array(z.string()).exactOptional(),
        first: z.int32().exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsFollowed: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetFollowedStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsMarkers: t.procedure
    .input(
      z.object({
        user_id: z.string().exactOptional(),
        video_id: z.string().exactOptional(),
        first: z.string().exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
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
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetStreamTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
