import { os } from '@orpc/server'
import * as z from 'zod'

export const getHooksIntegrationIdToken = os
  .route({
    method: 'GET',
    path: '/hooks/{integrationId}/{token}',
    tags: ['Incoming Webhooks'],
    summary: 'Execute Incoming Webhook',
    description:
      "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
  })
  .input(z.object({ integrationId: z.string(), token: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooksIntegrationIdToken = os
  .route({
    method: 'POST',
    path: '/hooks/{integrationId}/{token}',
    tags: ['Incoming Webhooks'],
    summary: 'Execute Incoming Webhook',
    description:
      "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
  })
  .input(
    z.object({
      integrationId: z.string(),
      token: z.string(),
      text: z.string().meta({ description: 'The message text to post.' }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
