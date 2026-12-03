import { os } from '@orpc/server'
import * as z from 'zod'

export const getOauthAuthorize = os
  .route({
    method: 'GET',
    path: '/oauth/authorize',
    tags: ['Authentication - OAuth'],
    summary: 'Authorize Application',
    description:
      "Construct then redirect to this URL. The Trakt website will request permissions for your app, which the user needs to approve. If the user isn't signed into Trakt, it will ask them to do so. Send `signup=true` if you prefer the account sign up page to be the default.\n\n**Note:** You should use the normal **https://trakt.tv** hostname when creating this URL and not the API URL.",
  })
  .input(
    z.object({
      response_type: z.string(),
      client_id: z.string(),
      redirect_uri: z.string(),
      state: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthDeviceCode = os
  .route({
    method: 'POST',
    path: '/oauth/device/code',
    tags: ['Authentication - Devices'],
    summary: 'Generate new device codes',
    description:
      'Generate new codes to start the device authentication process. The `device_code` and `interval` will be used later to poll for the `access_token`. The `user_code` and `verification_url` should be presented to the user as mentioned in the flow steps above.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |',
  })
  .input(
    z
      .object({ client_id: z.string().exactOptional() })
      .meta({
        examples: [
          { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthDeviceToken = os
  .route({
    method: 'POST',
    path: '/oauth/device/token',
    tags: ['Authentication - Devices'],
    summary: 'Poll for the access_token',
    description:
      'Use the `device_code` and poll at the `interval` (in seconds) to check if the user has authorized you app. Use `expires_in` to stop polling after that many seconds, and gracefully instruct the user to restart the process. **It is important to poll at the correct interval and also stop polling when expired.**\n\nWhen you receive a `200` success response, save the `access_token` so your app can authenticate the user in methods that require it. The `access_token` is valid for 3 months. Save and use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. Check below for all the error codes that you should handle.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `code` <span style="color:red;">*</a> | string | `device_code` from the initial method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n\n####  Status Codes\n\nThis method will send various HTTP status codes that you should handle accordingly.\n\n| Code | Description |\n|---|---|\n| `200` | Success - *save the `access_token`*\n| `400` | Pending - *waiting for the user to authorize your app*\n| `404` | Not Found - *invalid `device_code`*\n| `409` | Already Used - *user already approved this code*\n| `410` | Expired - *the tokens have expired, restart the process*\n| `418` | Denied - *user explicitly denied this code*\n| `429` | Slow Down - *your app is polling too quickly*',
  })
  .input(
    z
      .object({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
        code: z.string().exactOptional(),
      })
      .meta({
        examples: [
          {
            client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
            client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
            code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRevoke = os
  .route({
    method: 'POST',
    path: '/oauth/revoke',
    tags: ['Authentication - OAuth'],
    summary: 'Revoke an access_token',
    description:
      'An `access_token` can be revoked when a user signs out of their Trakt account in your app. This is not required, but might improve the user experience so the user doesn\'t have an unused app connection hanging around.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `token` <span style="color:red;">*</a> | string | A valid OAuth `access_token`. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |',
  })
  .input(
    z
      .object({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
        token: z.string().exactOptional(),
      })
      .meta({
        examples: [
          {
            client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
            client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
            token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['Authentication - OAuth'],
    summary: 'Exchange refresh_token for access_token',
    description:
      'Use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. The `access_token` is valid for 3 months before it needs to be refreshed again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `refresh_token` <span style="color:red;">*</a> | string | Saved from the initial token method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `redirect_uri` <span style="color:red;">*</a> | string | URI specified in your app settings. |\n| `grant_type` <span style="color:red;">* </a> | string | `refresh_token` |',
    successDescription: "If the `refresh_token` is valid, you'll get the `access_token` back.",
  })
  .input(
    z
      .object({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
        grant_type: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        refresh_token: z.string().exactOptional(),
      })
      .meta({
        examples: [
          {
            client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
            client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
            grant_type: 'refresh_token',
            redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
            refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
