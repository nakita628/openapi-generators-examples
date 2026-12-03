import { os } from '@orpc/server'
import { type } from 'arktype'

export const getConsoleId = os
  .route({
    method: 'GET',
    path: '/console/{id}',
    tags: ['instance'],
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'url?': 'string', 'host?': 'string', 'path?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
