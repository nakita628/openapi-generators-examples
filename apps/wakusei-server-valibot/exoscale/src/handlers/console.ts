import { os } from '@orpc/server'
import * as v from 'valibot'

export const getConsoleId = os
  .route({
    method: 'GET',
    path: '/console/{id}',
    tags: ['instance'],
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ url: v.string(), host: v.string(), path: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
