import { os } from '@orpc/server'
import * as v from 'valibot'
import { MethodsSchema } from '../components'

export const getMethods = os
  .route({
    method: 'GET',
    path: '/methods',
    tags: ['Techniques'],
    summary: 'List methods',
    description: 'Get all generic methods metadata',
    successDescription: 'Methods information',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ methods: MethodsSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMethodsReload = os
  .route({
    method: 'POST',
    path: '/methods/reload',
    tags: ['Techniques'],
    summary: 'Reload methods',
    description: 'Reload methods metadata from file system',
    successDescription: 'Methods information',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ methods: MethodsSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
