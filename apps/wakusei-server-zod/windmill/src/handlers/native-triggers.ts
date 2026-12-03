import { os } from '@orpc/server'
import * as z from 'zod'
import { NativeServiceNameSchema } from '../components'

export const postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId = os
  .route({
    method: 'POST',
    path: '/native_triggers/{service_name}/w/{workspace_id}/webhook/{internal_id}',
    tags: ['native_trigger'],
    summary: 'receive webhook from external native trigger service',
    successDescription: 'webhook received successfully',
  })
  .input(
    z.object({
      service_name: NativeServiceNameSchema,
      workspace_id: z.string(),
      internal_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
