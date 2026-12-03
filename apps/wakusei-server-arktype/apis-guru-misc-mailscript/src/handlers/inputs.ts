import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetAllInputsResponseSchema } from '../components'

export const getInputs = os
  .route({
    method: 'GET',
    path: '/inputs',
    tags: ['inputs'],
    summary: 'Get all inputs you have access to',
    successDescription: 'successful operation',
  })
  .input(type({ 'name?': type('string') }))
  .output(GetAllInputsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
