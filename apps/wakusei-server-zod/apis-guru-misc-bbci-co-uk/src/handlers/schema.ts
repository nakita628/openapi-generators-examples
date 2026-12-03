import { os } from '@orpc/server'
import { IblSchema } from '../components'

export const getSchemaIblJson = os
  .route({
    method: 'GET',
    path: '/schema/ibl.json',
    tags: ['Metadata'],
    summary: 'Get schema',
    description: 'Get schema',
    successDescription: 'Default response',
  })
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
