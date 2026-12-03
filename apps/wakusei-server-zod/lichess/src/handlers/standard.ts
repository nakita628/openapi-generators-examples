import { os } from '@orpc/server'
import * as z from 'zod'
import { TablebaseJsonSchema } from '../components'

export const getStandard = os
  .route({
    method: 'GET',
    path: '/standard',
    tags: ['Tablebase'],
    summary: 'Tablebase lookup',
    description:
      '**Endpoint: <https://tablebase.lichess.org>**\n\nExample: `curl http://tablebase.lichess.org/standard?fen=4k3/6KP/8/8/8/8/7p/8_w_-_-_0_1`\n',
    successDescription: 'The tablebase information for the position in standard chess.',
  })
  .input(
    z.object({ fen: z.string(), dtc: z.enum(['never', 'auxiliary', 'always']).exactOptional() }),
  )
  .output(TablebaseJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
