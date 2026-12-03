import { os } from '@orpc/server'
import * as z from 'zod'
import { StartARaidResponseSchema } from '../components'

export const postRaids = os
  .route({
    method: 'POST',
    path: '/raids',
    tags: ['Raids'],
    summary: 'Raid another channel by sending the broadcaster’s viewers to the targeted channel.',
    description:
      'Raid another channel by sending the broadcaster’s viewers to the targeted channel.\n\nWhen you call the API from a chat bot or extension, the Twitch UX pops up a window at the top of the chat room that identifies the number of viewers in the raid. The raid occurs when the broadcaster clicks **Raid Now** or after the 90-second countdown expires.\n\nTo determine whether the raid successfully occurred, you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event. For more information, see [Get notified when a raid begins](https://dev.twitch.tv/docs/api/raids#get-notified-when-a-raid-begins).\n\nTo cancel a pending raid, use the [Cancel a raid](https://dev.twitch.tv/docs/api/reference#cancel-a-raid) endpoint.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
    successDescription:
      'Successfully requested to start a raid. To determine whether the raid successfully occurred (that is, the broadcaster clicked **Raid Now** or the countdown expired), you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event.',
  })
  .input(
    z.object({
      from_broadcaster_id: z.string().exactOptional(),
      to_broadcaster_id: z.string().exactOptional(),
    }),
  )
  .output(StartARaidResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRaids = os
  .route({
    method: 'DELETE',
    path: '/raids',
    tags: ['Raids'],
    summary: 'Cancel a pending raid.',
    description:
      'Cancel a pending raid.\n\nYou can cancel a raid at any point up until the broadcaster clicks **Raid Now** in the Twitch UX or the 90-second countdown expires.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
    successStatus: 204,
    successDescription:
      "The pending raid was successfully canceled.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/raids?broadcaster_id=12345678' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
  })
  .input(z.object({ broadcaster_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
