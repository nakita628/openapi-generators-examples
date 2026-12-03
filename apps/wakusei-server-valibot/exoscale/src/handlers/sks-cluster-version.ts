import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSksClusterVersion = os
  .route({
    method: 'GET',
    path: '/sks-cluster-version',
    tags: ['cluster'],
    summary: 'List available versions for SKS clusters',
    successDescription: '200',
  })
  .input(v.object({ 'include-deprecated': v.optional(v.string()) }))
  .output(v.partial(v.object({ 'sks-cluster-versions': v.array(v.string()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
