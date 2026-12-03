import { os } from '@orpc/server'
import * as z from 'zod'

export const getSksTemplateKubeVersionVariant = os
  .route({
    method: 'GET',
    path: '/sks-template/{kube-version}/{variant}',
    tags: ['nodepool-template'],
    description: 'Get the active template for a given kube version and variant (standard | nvidia)',
    successDescription: '200',
  })
  .input(z.object({ 'kube-version': z.string(), variant: z.enum(['standard', 'nvidia']) }))
  .output(z.object({ 'active-template': z.uuid().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
