import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateGuestStarSessionResponseSchema,
  EndGuestStarSessionResponseSchema,
  GetChannelGuestStarSettingsResponseSchema,
  GetGuestStarInvitesResponseSchema,
  GetGuestStarSessionResponseSchema,
} from '../components'

export const getGuestStarChannelSettings = os
  .route({
    method: 'GET',
    path: '/guest_star/channel_settings',
    tags: ['Guest Star'],
    summary:
      'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.',
    description:
      'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
    successDescription: 'Successfully retrieved the Guest Star settings.',
  })
  .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string() }))
  .output(GetChannelGuestStarSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGuestStarChannelSettings = os
  .route({
    method: 'PUT',
    path: '/guest_star/channel_settings',
    tags: ['Guest Star'],
    summary:
      'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.',
    description:
      'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfully updated channel settings\n\n__Examples__\n\n_Request:_\n\nUpdate browser source layout settings\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&group_layout=TILED_LAYOUT` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nDisable moderator control of slot live setting\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&is_moderator_send_live_enabled=false` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nUpdate max slot count\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&slot_count=6` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nRegenerate browser sources\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&regenerate_browser_sources=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGuestStarSession = os
  .route({
    method: 'GET',
    path: '/guest_star/session',
    tags: ['Guest Star'],
    summary: 'BETA Gets information about an ongoing Guest Star session for a particular channel.',
    description:
      'BETA Gets information about an ongoing Guest Star session for a particular channel.\n\n__Authorization:__\n\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`\n* Guests must be either invited or assigned a slot within the session',
    successDescription: 'Successfully retrieved the Guest Star session.',
  })
  .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string() }))
  .output(GetGuestStarSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGuestStarSession = os
  .route({
    method: 'POST',
    path: '/guest_star/session',
    tags: ['Guest Star'],
    summary: 'BETA Programmatically creates a Guest Star session on behalf of the broadcaster.',
    description:
      'BETA Programmatically creates a Guest Star session on behalf of the broadcaster. Requires the broadcaster to be present in the call interface, or the call will be ended automatically.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
    successDescription: 'Successfully started the Guest Star session.',
  })
  .input(z.object({ broadcaster_id: z.string() }))
  .output(CreateGuestStarSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGuestStarSession = os
  .route({
    method: 'DELETE',
    path: '/guest_star/session',
    tags: ['Guest Star'],
    summary: 'BETA Programmatically ends a Guest Star session on behalf of the broadcaster.',
    description:
      'BETA Programmatically ends a Guest Star session on behalf of the broadcaster. Performs the same action as if the host clicked the “End Call” button in the Guest Star UI.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
    successDescription: 'Successfully ended the Guest Star session.',
  })
  .input(z.object({ broadcaster_id: z.string(), session_id: z.string() }))
  .output(EndGuestStarSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGuestStarInvites = os
  .route({
    method: 'GET',
    path: '/guest_star/invites',
    tags: ['Guest Star'],
    summary: 'BETA Provides the caller with a list of pending invites to a Guest Star session.',
    description:
      'BETA Provides the caller with a list of pending invites to a Guest Star session, including the invitee’s ready status while joining the waiting room.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
    successDescription: 'Successfully retrieved the broadcaster’s Guest Star invites.',
  })
  .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string(), session_id: z.string() }))
  .output(GetGuestStarInvitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGuestStarInvites = os
  .route({
    method: 'POST',
    path: '/guest_star/invites',
    tags: ['Guest Star'],
    summary:
      'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.',
    description:
      'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfully sent the Guest Star invite\n\n__Examples__\n\n_Request:_\n\nInvite user to Guest Star session\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      moderator_id: z.string(),
      session_id: z.string(),
      guest_id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGuestStarInvites = os
  .route({
    method: 'DELETE',
    path: '/guest_star/invites',
    tags: ['Guest Star'],
    summary: 'BETA Revokes a previously sent invite for a Guest Star session.',
    description:
      'BETA Revokes a previously sent invite for a Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfully deleted the Guest Star invite\n\n__Examples__\n\n_Request:_\n\nRemove invite to session\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      moderator_id: z.string(),
      session_id: z.string(),
      guest_id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGuestStarSlot = os
  .route({
    method: 'POST',
    path: '/guest_star/slot',
    tags: ['Guest Star'],
    summary:
      'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session.',
    description:
      'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session, once that guest has indicated they are ready to join.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfuly assigned guest to slot\n\n__Examples__\n\n_Request:_\n\nAssign invited user to slot\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104&slot_id=1` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      moderator_id: z.string(),
      session_id: z.string(),
      guest_id: z.string(),
      slot_id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGuestStarSlot = os
  .route({
    method: 'DELETE',
    path: '/guest_star/slot',
    tags: ['Guest Star'],
    summary:
      'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session.',
    description:
      'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session. This revokes their access to the session immediately and disables their access to publish or subscribe to media within the session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfuly removed user from slot\n\n__Examples__\n\n_Request:_\n\nRemove user from slot\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104&slot_id=1` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGuestStarSlot = os
  .route({
    method: 'PATCH',
    path: '/guest_star/slot',
    tags: ['Guest Star'],
    summary:
      'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.',
    description:
      'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfuly updated slot(s)\n\n__Examples__\n\n_Request:_\n\nMove slot assignment to a new slot ID\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&source_slot_id=1&destination_slot_id=2` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      moderator_id: z.string(),
      session_id: z.string(),
      source_slot_id: z.string(),
      destination_slot_id: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGuestStarSlotSettings = os
  .route({
    method: 'PATCH',
    path: '/guest_star/slot_settings',
    tags: ['Guest Star'],
    summary:
      'BETA Allows a user to update slot settings for a particular guest within a Guest Star session.',
    description:
      'BETA Allows a user to update slot settings for a particular guest within a Guest Star session, such as allowing the user to share audio or video within the call as a host. These settings will be broadcasted to all subscribers which control their view of the guest in that slot. One or more of the optional parameters to this API can be specified at any time.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
    successStatus: 204,
    successDescription:
      "Successfuly updated slot settings\n\n__Examples__\n\n_Request:_\n\nUpdate slot settings to enable slot in broadcasting software\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_audio_enabled=false` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nMute a slot’s audio for a guest\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_live=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nAllow slot audio to be unmuted by a guest. **NOTE**: This operation does not immediately unmute the guest. The guest will be notified they can unmute themselves when ready.\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_audio_enabled=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      moderator_id: z.string(),
      session_id: z.string(),
      slot_id: z.string(),
      is_audio_enabled: z.stringbool().exactOptional(),
      is_video_enabled: z.stringbool().exactOptional(),
      is_live: z.stringbool().exactOptional(),
      volume: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
