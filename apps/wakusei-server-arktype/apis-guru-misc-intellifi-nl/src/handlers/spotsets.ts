import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResponseDefaultResourceSchema, SpotSetCreateSchema, SpotSetSchema } from '../components'

export const getSpotsets = os
  .route({
    method: 'GET',
    path: '/spotsets',
    tags: ['spotsets'],
    summary: 'Get spotsets',
    successDescription: 'A JSON object containing the spotset',
  })
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpotsets = os
  .route({
    method: 'POST',
    path: '/spotsets',
    tags: ['spotsets'],
    summary: 'Create spotset',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(SpotSetCreateSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsetsId = os
  .route({
    method: 'GET',
    path: '/spotsets/{id}',
    tags: ['spotsets'],
    summary: 'Get spotset',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(type({ id: type('string') }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsetsId = os
  .route({
    method: 'PUT',
    path: '/spotsets/{id}',
    tags: ['spotsets'],
    summary: 'Update existing spotset',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    type({
      id: type('string'),
      'delete?': type('boolean').describe(
        'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
      ),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
