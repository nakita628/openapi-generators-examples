import { os } from '@orpc/server'
import * as z from 'zod'
import { AssetsResponseSchema } from '../components'

export const getAssets = os
  .route({
    method: 'GET',
    path: '/assets',
    summary: 'query for underlying infrastructure assets',
    description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
    successDescription: 'Success',
  })
  .input(z.object({ window: z.string() }))
  .output(AssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
