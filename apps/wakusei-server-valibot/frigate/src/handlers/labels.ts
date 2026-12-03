import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels',
    tags: ['App'],
    summary: 'Get Labels',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ camera: v.optional(v.optional(v.string(), '')) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
