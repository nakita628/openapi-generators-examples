import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetChannelGuestStarSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGuestStarChannelSettings: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        is_moderator_send_live_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
            ),
          ),
        ),
        slot_count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
            ),
          ),
        ),
        is_browser_source_audio_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
            ),
          ),
        ),
        group_layout: v.optional(
          v.pipe(
            v.picklist([
              'TILED_LAYOUT',
              'SCREENSHARE_LAYOUT',
              'HORIZONTAL_LAYOUT',
              'VERTICAL_LAYOUT',
            ]),
            v.description(
              'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
            ),
          ),
        ),
        regenerate_browser_sources: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarSession: t.procedure
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetGuestStarSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSession: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(CreateGuestStarSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSession: t.procedure
    .input(v.object({ broadcaster_id: v.string(), session_id: v.string() }))
    .output(EndGuestStarSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarInvites: t.procedure
    .input(
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), session_id: v.string() }),
    )
    .output(GetGuestStarInvitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarInvites: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarInvites: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSlot: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
        slot_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSlot: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
        slot_id: v.string(),
        should_reinvite_guest: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlot: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        source_slot_id: v.string(),
        destination_slot_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlotSettings: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        slot_id: v.string(),
        is_audio_enabled: v.optional(v.boolean()),
        is_video_enabled: v.optional(v.boolean()),
        is_live: v.optional(v.boolean()),
        volume: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
