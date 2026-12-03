import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChannelGuestStarSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGuestStarChannelSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          is_moderator_send_live_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
            }),
          ),
          slot_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
            }),
          ),
          is_browser_source_audio_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
            }),
          ),
          group_layout: Schema.optionalKey(
            Schema.Literals([
              'TILED_LAYOUT',
              'SCREENSHARE_LAYOUT',
              'HORIZONTAL_LAYOUT',
              'VERTICAL_LAYOUT',
            ]).annotate({
              description:
                'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
            }),
          ),
          regenerate_browser_sources: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGuestStarSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSession: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CreateGuestStarSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, session_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndGuestStarSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGuestStarInvitesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSlot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
          slot_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSlot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
          slot_id: Schema.String,
          should_reinvite_guest: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          source_slot_id: Schema.String,
          destination_slot_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlotSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          slot_id: Schema.String,
          is_audio_enabled: Schema.optionalKey(Schema.Boolean),
          is_video_enabled: Schema.optionalKey(Schema.Boolean),
          is_live: Schema.optionalKey(Schema.Boolean),
          volume: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
