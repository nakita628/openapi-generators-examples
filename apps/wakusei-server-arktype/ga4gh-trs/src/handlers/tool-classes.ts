import { os } from '@orpc/server'
import { type } from 'arktype'
import { ToolClassSchema } from '../components'

export const getToolClasses = os
  .route({
    method: 'GET',
    path: '/toolClasses',
    tags: ['GA4GH'],
    summary: 'List all tool types',
    description: 'This endpoint returns all tool-classes available.\n',
    successDescription: 'A list of potential tool classes.',
  })
  .output(type(ToolClassSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
