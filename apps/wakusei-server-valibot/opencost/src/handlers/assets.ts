import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssetsResponseSchema } from '../components'

export const getAssets = os
  .route({
    method: 'GET',
    path: '/assets',
    summary: 'query for underlying infrastructure assets',
    description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
    successDescription: 'Success',
  })
  .input(v.object({ window: v.string() }))
  .output(AssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
