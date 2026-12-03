import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [1] })
        .exactOptional(),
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
  .input(z.object({ pacerUserId: z.string().min(6).max(40) }))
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
  .input(z.object({ pacerUserId: z.string().min(6).max(40) }))
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
