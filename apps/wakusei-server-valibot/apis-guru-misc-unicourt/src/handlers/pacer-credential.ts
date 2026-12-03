import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  PacerCredentialSchema,
  SuccessSchema,
} from '../components'

export const getPacerCredential = os
  .route({
    method: 'GET',
    path: '/pacerCredential',
    tags: ['PACER Credential API'],
    summary: 'Get Pacer Credential List.',
    description: 'List registered PACER credentials.',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(PacerCredentialListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPacerCredential = os
  .route({
    method: 'PUT',
    path: '/pacerCredential',
    tags: ['PACER Credential API'],
    summary: 'Add Pacer Credential.',
    description: 'Register PACER credentials with UniCourt.',
  })
  .input(PacerCredentialRequestSchema)
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCredentialPacerUserId = os
  .route({
    method: 'GET',
    path: '/pacerCredential/{pacerUserId}',
    tags: ['PACER Credential API'],
    summary: 'Get Pacer Credential for a requested pacer User Id.',
    description: 'Retrieve the PACER credentials for the specified PACER username.',
  })
  .input(v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }))
  .output(PacerCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePacerCredentialPacerUserId = os
  .route({
    method: 'DELETE',
    path: '/pacerCredential/{pacerUserId}',
    tags: ['PACER Credential API'],
    summary: 'Remove Pacer credential for a specific Pacer User Id.',
    description: 'De-register the PACER credentials for the specified PACER username.',
  })
  .input(v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }))
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
