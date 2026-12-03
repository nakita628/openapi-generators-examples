import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateGuestStarSessionResponseSchema,
  EndGuestStarSessionResponseSchema,
  GetChannelGuestStarSettingsResponseSchema,
  GetGuestStarInvitesResponseSchema,
  GetGuestStarSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const guestStarRouter = t.router({
  getGuestStarChannelSettings: t.procedure
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string() }))
    .output(GetChannelGuestStarSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGuestStarChannelSettings: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        is_moderator_send_live_enabled: z
          .boolean()
          .meta({
            description:
              'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
          })
          .exactOptional(),
        slot_count: z
          .int32()
          .meta({
            description:
              'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
          })
          .exactOptional(),
        is_browser_source_audio_enabled: z
          .boolean()
          .meta({
            description:
              'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
          })
          .exactOptional(),
        group_layout: z
          .enum(['TILED_LAYOUT', 'SCREENSHARE_LAYOUT', 'HORIZONTAL_LAYOUT', 'VERTICAL_LAYOUT'])
          .meta({
            description:
              'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
          })
          .exactOptional(),
        regenerate_browser_sources: z
          .boolean()
          .meta({
            description:
              'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarSession: t.procedure
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string() }))
    .output(GetGuestStarSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSession: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(CreateGuestStarSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSession: t.procedure
    .input(z.object({ broadcaster_id: z.string(), session_id: z.string() }))
    .output(EndGuestStarSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarInvites: t.procedure
    .input(
      z.object({ broadcaster_id: z.string(), moderator_id: z.string(), session_id: z.string() }),
    )
    .output(GetGuestStarInvitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarInvites: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarInvites: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSlot: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
        slot_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSlot: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
        slot_id: z.string(),
        should_reinvite_guest: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlot: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        source_slot_id: z.string(),
        destination_slot_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlotSettings: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        slot_id: z.string(),
        is_audio_enabled: z.boolean().exactOptional(),
        is_video_enabled: z.boolean().exactOptional(),
        is_live: z.boolean().exactOptional(),
        volume: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
