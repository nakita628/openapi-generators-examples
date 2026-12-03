import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      meeting_name: v.string(),
      voice_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            url: v.pipe(
              v.string(),
              v.description('The URL for the BigBlueButton video call.\n'),
              v.metadata({
                examples: [
                  '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&name=%22your_meeting_name%22&checksum=%22somechecksum%22',
                ],
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              msg: '',
              result: 'success',
              url: '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&checksum=%22somechecksum%22',
            },
          ],
        }),
      ),
    ]),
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            url: v.pipe(
              v.string(),
              v.description('The URL for the Nextcloud Talk conversation.\n'),
              v.metadata({ examples: ['https://nextcloud.example.com/index.php/call/abc123xyz'] }),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              msg: '',
              result: 'success',
              url: 'https://nextcloud.example.com/index.php/call/abc123xyz',
            },
          ],
        }),
      ),
    ]),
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            url: v.pipe(
              v.string(),
              v.description('The URL for the Webex meeting.\n'),
              v.metadata({
                examples: [
                  'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
                ],
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              msg: '',
              result: 'success',
              url: 'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
            },
          ],
        }),
      ),
    ]),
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            url: v.pipe(
              v.string(),
              v.description('The URL for the Google Meet video call.\n'),
              v.metadata({ examples: ['https://meet.google.com/abc-mnop-xyz'] }),
            ),
          }),
        ),
        v.metadata({
          examples: [{ msg: '', result: 'success', url: 'https://meet.google.com/abc-mnop-xyz' }],
        }),
      ),
    ]),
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            url: v.pipe(
              v.string(),
              v.description('The URL for the Constructor Groups video call.\n'),
              v.metadata({ examples: ['https://example.constructor.app/groups/room/room-123'] }),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              msg: '',
              result: 'success',
              url: 'https://example.constructor.app/groups/room/room-123',
            },
          ],
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
