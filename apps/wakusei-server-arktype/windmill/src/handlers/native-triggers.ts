import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      service_name: NativeServiceNameSchema,
      workspace_id: type('string'),
      internal_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
