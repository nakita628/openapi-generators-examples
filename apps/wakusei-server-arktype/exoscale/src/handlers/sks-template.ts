import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSksTemplateKubeVersionVariant = os
  .route({
    method: 'GET',
    path: '/sks-template/{kube-version}/{variant}',
    tags: ['nodepool-template'],
    description: 'Get the active template for a given kube version and variant (standard | nvidia)',
    successDescription: '200',
  })
  .input(type({ 'kube-version': type('string'), variant: type("'standard' | 'nvidia'") }))
  .output(type({ 'active-template?': 'string.uuid' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
