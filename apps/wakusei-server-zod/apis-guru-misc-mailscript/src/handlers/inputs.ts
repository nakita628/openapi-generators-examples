import { os } from '@orpc/server'
import * as z from 'zod'
import { GetAllInputsResponseSchema } from '../components'

export const getInputs = os
  .route({
    method: 'GET',
    path: '/inputs',
    tags: ['inputs'],
    summary: 'Get all inputs you have access to',
    successDescription: 'successful operation',
  })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(GetAllInputsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
