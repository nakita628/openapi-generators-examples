import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLogsSocketAppId = os
  .route({
    method: 'GET',
    path: '/logs-socket/{appId}',
    tags: ['all'],
    description:
      'WebSocket to get logs for :appID. Optional queryString arg bind_to_es=true to bind WS on log storage and not real time AMQP broker',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
