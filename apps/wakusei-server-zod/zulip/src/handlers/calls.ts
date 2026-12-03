import { os } from '@orpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

export const getCallsBigbluebuttonCreate = os
  .route({
    method: 'GET',
    path: '/calls/bigbluebutton/create',
    tags: ['channels'],
    summary: 'Create BigBlueButton video call',
    description:
      "Create a video call URL for a BigBlueButton video call.\nRequires [BigBlueButton 2.4+](/integrations/big-blue-button)\nto be configured on the Zulip server.\n\nThe acting user will be given the moderator role on the call.\n\nReturns an error if BigBlueButton isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured BigBlueButton as its video call provider.\n\nPrior to Zulip 10.0 (feature level 337), every\nuser was given the moderator role on BigBlueButton calls, via\nencoding a moderator password in the generated URLs.\n",
    successDescription: 'Success.',
  })
  .input(z.object({ meeting_name: z.string(), voice_only: z.stringbool().exactOptional() }))
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          url: z
            .string()
            .meta({
              description: 'The URL for the BigBlueButton video call.\n',
              examples: [
                '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&name=%22your_meeting_name%22&checksum=%22somechecksum%22',
              ],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              msg: '',
              result: 'success',
              url: '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&checksum=%22somechecksum%22',
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsNextcloudTalkCreate = os
  .route({
    method: 'POST',
    path: '/calls/nextcloud_talk/create',
    tags: ['channels'],
    summary: 'Create Nextcloud Talk video call',
    description:
      "Create a video call URL for a Nextcloud Talk video call. Requires\n[Nextcloud Talk](/integrations/nextcloud-talk) to be configured on the\nZulip server.\n\nReturns an error if Nextcloud Talk isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Nextcloud Talk as its video call provider.\n\nNew in Zulip 12.0 (feature level 465).\n",
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          url: z
            .string()
            .meta({
              description: 'The URL for the Nextcloud Talk conversation.\n',
              examples: ['https://nextcloud.example.com/index.php/call/abc123xyz'],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              msg: '',
              result: 'success',
              url: 'https://nextcloud.example.com/index.php/call/abc123xyz',
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsWebexCreate = os
  .route({
    method: 'POST',
    path: '/calls/webex/create',
    tags: ['channels'],
    summary: 'Create Webex video call',
    description:
      "Create a video call URL for a Webex video call.\n\nRequires [Webex integration](/integrations/webex) to be configured\non the Zulip server.\n\nClients should confirm that the user has completed the OAuth process\nwith Webex and has a Webex token before attempting to create a video\ncall URL. See the `has_webex_token` field in the [`POST /register`\nresponse](/api/register-queue), as well as the [`has_webex_token`\nevent type](/api/get-events#has_webex_token).\n\nReturns an error if Webex isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Webex as its video call provider.\n\nNew in Zulip 12.0 (feature level 493).\n",
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          url: z
            .string()
            .meta({
              description: 'The URL for the Webex meeting.\n',
              examples: [
                'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
              ],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              msg: '',
              result: 'success',
              url: 'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsGoogleMeetCreate = os
  .route({
    method: 'POST',
    path: '/calls/google_meet/create',
    tags: ['channels'],
    summary: 'Create Google Meet video call',
    description:
      "Create a video call URL for a Google Meet video call.\n\nRequires the [Google Meet integration](/integrations/google-meet) to be\nconfigured on the Zulip server.\n\nClients should confirm that the user has completed the OAuth process\nwith Google and has a Google Meet token before attempting to create a\nvideo call URL. See the `has_google_meet_token` field in the [`POST\n/register` response](/api/register-queue), as well as the\n[`has_google_meet_token` event type](/api/get-events#has_google_meet_token).\n\nReturns an error if Google Meet isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Google Meet as its video call provider.\n\nNew in Zulip 13.0 (feature level 514).\n",
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          url: z
            .string()
            .meta({
              description: 'The URL for the Google Meet video call.\n',
              examples: ['https://meet.google.com/abc-mnop-xyz'],
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ msg: '', result: 'success', url: 'https://meet.google.com/abc-mnop-xyz' }],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsConstructorgroupsCreate = os
  .route({
    method: 'POST',
    path: '/calls/constructorgroups/create',
    tags: ['channels'],
    summary: 'Create Constructor Groups video call',
    description:
      "Create a video call URL for a Constructor Groups video call.\nRequires [Constructor Groups](/integrations/constructor-groups)\nto be configured on the Zulip server.\n\nReturns an error if Constructor Groups isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Constructor Groups as its video call provider.\n\nNew in Zulip 12.0 (feature level 460).\n",
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          url: z
            .string()
            .meta({
              description: 'The URL for the Constructor Groups video call.\n',
              examples: ['https://example.constructor.app/groups/room/room-123'],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              msg: '',
              result: 'success',
              url: 'https://example.constructor.app/groups/room/room-123',
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
