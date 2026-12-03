import { os } from '@orpc/server'
import { type } from 'arktype'
import { StyleEntitySchema } from '../components'

export const getStylesPath = os
  .route({
    method: 'GET',
    path: '/styles/{path}',
    tags: ['styles'],
    summary: 'Show Style',
    description: 'Show Style',
    successDescription: 'The Styles object.',
  })
  .input(type({ path: type('string') }))
  .output(StyleEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStylesPath = os
  .route({
    method: 'DELETE',
    path: '/styles/{path}',
    tags: ['styles'],
    summary: 'Delete Style',
    description: 'Delete Style',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(type({ path: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStylesPath = os
  .route({
    method: 'PATCH',
    path: '/styles/{path}',
    tags: ['styles'],
    summary: 'Update Style',
    description: 'Update Style',
    successDescription: 'The Styles object.',
  })
  .input(type({ path: type('string') }))
  .output(StyleEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
