import { os } from '@orpc/server'
import * as v from 'valibot'

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Create Webhook',
    description:
      "Create a webhook that triggers a collection with your custom payload.\n\nYou can specify the webhook name and the collection to trigger by using the following attributes of the `webhook` object on your JSON body:\n\n* `name`: the name of the webhook that you're creating.\n* `collection`: the ID of the collection that you want to trigger once this webhook is called.\n\nOnce created, the webhook URL can be retrieved by accessing the `webhookUrl` attribute of the `webhook` object on the response JSON payload.",
  })
  .input(
    v.object({
      workspace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] }))),
      webhook: v.optional(
        v.partial(
          v.object({
            collection: v.pipe(v.string(), v.metadata({ examples: ['{{collection_id}}'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['{{webhook_name}}'] })),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
