import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetAllInputsResponseSchema } from '../components'

export const getInputs = os
  .route({
    method: 'GET',
    path: '/inputs',
    tags: ['inputs'],
    summary: 'Get all inputs you have access to',
    successDescription: 'successful operation',
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(GetAllInputsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
