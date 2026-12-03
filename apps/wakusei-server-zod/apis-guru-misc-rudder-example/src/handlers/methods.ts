import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ methods: MethodsSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ methods: MethodsSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
