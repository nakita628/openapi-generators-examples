import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      service_name: NativeServiceNameSchema,
      workspace_id: v.string(),
      internal_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
