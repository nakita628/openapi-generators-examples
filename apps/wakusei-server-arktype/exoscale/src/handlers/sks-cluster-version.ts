import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSksClusterVersion = os
  .route({
    method: 'GET',
    path: '/sks-cluster-version',
    tags: ['cluster'],
    summary: 'List available versions for SKS clusters',
    successDescription: '200',
  })
  .input(type({ 'include-deprecated?': type('string') }))
  .output(type({ 'sks-cluster-versions?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
