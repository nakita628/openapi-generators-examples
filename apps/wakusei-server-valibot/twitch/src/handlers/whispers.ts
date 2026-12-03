import { os } from '@orpc/server'
import * as v from 'valibot'

export const postWhispers = os
  .route({
    method: 'POST',
    path: '/whispers',
    tags: ['Whispers'],
    summary: 'Sends a whisper message to the specified user.',
    description:
      'Sends a whisper message to the specified user.\n\nNOTE: The user sending the whisper must have a verified phone number (see the **Phone Number** setting in your [Security and Privacy](https://www.twitch.tv/settings/security) settings).\n\nNOTE: The API may silently drop whispers that it suspects of violating Twitch policies. (The API does not indicate that it dropped the whisper; it returns a 204 status code as if it succeeded.)\n\n**Rate Limits**: You may whisper to a maximum of 40 unique recipients per day. Within the per day limit, you may whisper a maximum of 3 whispers per second and a maximum of 100 whispers per minute.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:whispers** scope.',
    successStatus: 204,
    successDescription:
      "Successfully sent the whisper message or the message was silently dropped.\n\n__Examples__\n\n_Request:_\n\nSend the user a whisper message.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/whispers?from_user_id=123&to_user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"hello\"}'\n```",
  })
  .input(
    v.object({
      from_user_id: v.string(),
      to_user_id: v.string(),
      message: v.pipe(
        v.string(),
        v.description(
          "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
