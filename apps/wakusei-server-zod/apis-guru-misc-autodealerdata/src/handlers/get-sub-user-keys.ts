import { os } from '@orpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

export const getGetSubUserKeys = os
  .route({
    method: 'GET',
    path: '/getSubUserKeys',
    tags: ['Authentication'],
    summary: 'Get all Sub User Keys associated with your account.',
    description: 'Get a list of your issued SubUser API Keys. Includes active and revoked keys.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ apiID: z.string(), apiKey: z.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
