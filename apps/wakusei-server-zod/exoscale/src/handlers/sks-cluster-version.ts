import { os } from '@orpc/server'
import * as z from 'zod'

export const getSksClusterVersion = os
  .route({
    method: 'GET',
    path: '/sks-cluster-version',
    tags: ['cluster'],
    summary: 'List available versions for SKS clusters',
    successDescription: '200',
  })
  .input(z.object({ 'include-deprecated': z.string().exactOptional() }))
  .output(z.object({ 'sks-cluster-versions': z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
