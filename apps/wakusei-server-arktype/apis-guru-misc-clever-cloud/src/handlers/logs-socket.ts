import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogsSocketAppId = os
  .route({
    method: 'GET',
    path: '/logs-socket/{appId}',
    tags: ['all'],
    description:
      'WebSocket to get logs for :appID. Optional queryString arg bind_to_es=true to bind WS on log storage and not real time AMQP broker',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
