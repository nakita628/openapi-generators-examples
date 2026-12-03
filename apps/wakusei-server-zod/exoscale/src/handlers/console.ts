import { os } from '@orpc/server'
import * as z from 'zod'

export const getConsoleId = os
  .route({
    method: 'GET',
    path: '/console/{id}',
    tags: ['instance'],
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      url: z.string().exactOptional(),
      host: z.string().exactOptional(),
      path: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
