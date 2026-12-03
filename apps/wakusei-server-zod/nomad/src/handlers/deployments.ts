import { os } from '@orpc/server'
import * as z from 'zod'
import { DeploymentSchema } from '../components'

export const getDeployments = os
  .route({ method: 'GET', path: '/deployments', tags: ['Deployments'] })
  .input(
    z.object({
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
  .output(z.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
