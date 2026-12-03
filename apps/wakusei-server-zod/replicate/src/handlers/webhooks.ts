import { os } from '@orpc/server'
import * as z from 'zod'

export const getWebhooksDefaultSecret = os
  .route({
    method: 'GET',
    path: '/webhooks/default/secret',
    summary: 'Get the signing secret for the default webhook',
    description:
      'Get the signing secret for the default webhook endpoint. This is used to verify that webhook requests are coming from Replicate.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/webhooks/default/secret\n```\n\nThe response will be a JSON object with a `key` property:\n\n```json\n{\n  "key": "..."\n}\n```\n',
    successDescription: 'Success',
  })
  .output(
    z.object({ key: z.string().meta({ description: 'The signing secret.' }).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
