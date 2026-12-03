import { os } from '@orpc/server'
import * as z from 'zod'
import { ThreeDSecureSchema } from '../components'

export const get3dsecure = os
  .route({
    method: 'GET',
    path: '/3dsecure',
    tags: ['3D Secure'],
    summary: 'Retrieve a list of ThreeDSecure entries',
    successDescription: 'A list was retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ThreeDSecureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post3dsecure = os
  .route({
    method: 'POST',
    path: '/3dsecure',
    tags: ['3D Secure'],
    summary: 'Create a ThreeDSecure entry',
    description: 'Create a ThreeDSecure entry.\n',
    successStatus: 201,
    successDescription: 'ThreeDSecure entry was created.',
  })
  .input(ThreeDSecureSchema)
  .output(ThreeDSecureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get3dsecureId = os
  .route({
    method: 'GET',
    path: '/3dsecure/{id}',
    tags: ['3D Secure'],
    summary: 'Retrieve a ThreeDSecure entry',
    description: 'Retrieve a ThreeDSecure entry with specified identifier string.\n',
    successDescription: 'ThreeDSecure entry was retrieved successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(ThreeDSecureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
