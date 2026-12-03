import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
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
  .input(
    type({
      pacerUserId: type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
    }),
  )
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
  .input(
    type({
      pacerUserId: type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
    }),
  )
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
