import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ methods: MethodsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ methods: MethodsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
