import { os } from '@orpc/server'
import { type } from 'arktype'
import { DataAttributeSchema } from '../components'

export const postDataAttributesInfo = os
  .route({
    method: 'POST',
    path: '/dataAttributes.info',
    tags: ['DataAttributes'],
    summary: 'Retrieve a data attribute',
    description: 'Retrieve a data attribute by its unique identifier.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }))
  .output(type({ 'data?': DataAttributeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
