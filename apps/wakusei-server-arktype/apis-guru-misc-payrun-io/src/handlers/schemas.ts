import { os } from '@orpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema } from '../components'

export const getSchemas = os
  .route({
    method: 'GET',
    path: '/Schemas',
    tags: ['Schemas'],
    summary: 'Get a list of all available schemas',
    description: 'Returns a collection of links to all the available data object schemas',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemasDtoDataType = os
  .route({
    method: 'GET',
    path: '/Schemas/{DtoDataType}',
    tags: ['Schemas'],
    summary: 'Get XSD schema',
    description: 'Returns the XSD schema for the specified data type',
    successDescription: 'The data type XSD schema',
  })
  .input(type({ DtoDataType: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
