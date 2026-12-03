import { os } from '@orpc/server'
import * as z from 'zod'
import { CSIPluginSchema } from '../components'

export const getPluginCsiPluginID = os
  .route({ method: 'GET', path: '/plugin/csi/{pluginID}', tags: ['Plugins'] })
  .input(
    z.object({
      pluginID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(CSIPluginSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
