import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(ThreeDSecureSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(ThreeDSecureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
