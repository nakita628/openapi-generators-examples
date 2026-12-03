import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  ListVerifyProfilesResponseSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
  VerifyProfileResponseDataWrapperSchema,
} from '../components'

export const getVerifyProfiles = os
  .route({
    method: 'GET',
    path: '/verify_profiles',
    tags: ['Verify'],
    summary: 'List all Verify profiles',
    description: 'Gets a paginated list of Verify profiles.',
    successDescription: 'Expected Verify profile response to a valid request.',
  })
  .input(
    type({
      'filter[name]?': type('string').describe('Optional filter for profile names.'),
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page[number]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListVerifyProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerifyProfiles = os
  .route({
    method: 'POST',
    path: '/verify_profiles',
    tags: ['Verify'],
    summary: 'Create a Verify profile',
    description: 'Creates a new Verify profile to associate verifications with.',
    successDescription: 'Expected Verify profile response to a valid request.',
  })
  .input(
    type({
      'call?': CreateVerifyProfileCallRequestSchema,
      'flashcall?': CreateVerifyProfileFlashcallRequestSchema,
      'language?': 'string',
      name: 'string',
      'psd2?': CreateVerifyProfilePSD2RequestSchema,
      'sms?': CreateVerifyProfileSMSRequestSchema,
      'webhook_failover_url?': 'string',
      'webhook_url?': 'string',
      'whatsapp?': CreateVerifyProfileWhatsappRequestSchema,
    }),
  )
  .output(VerifyProfileResponseDataWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerifyProfilesVerifyProfileId = os
  .route({
    method: 'GET',
    path: '/verify_profiles/{verify_profile_id}',
    tags: ['Verify'],
    summary: 'Retrieve a Verify profile',
    description: 'Gets a single Verify profile.',
    successDescription: 'Expected Verify profile response to a valid request.',
  })
  .input(type({ verify_profile_id: type('string.uuid') }))
  .output(VerifyProfileResponseDataWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVerifyProfilesVerifyProfileId = os
  .route({
    method: 'DELETE',
    path: '/verify_profiles/{verify_profile_id}',
    tags: ['Verify'],
    summary: 'Delete a Verify profile',
    successDescription: 'Expected Verify profile response to a valid request.',
  })
  .input(type({ verify_profile_id: type('string.uuid') }))
  .output(VerifyProfileResponseDataWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVerifyProfilesVerifyProfileId = os
  .route({
    method: 'PATCH',
    path: '/verify_profiles/{verify_profile_id}',
    tags: ['Verify'],
    summary: 'Update a Verify profile',
    successDescription: 'Expected Verify profile response to a valid request.',
  })
  .input(
    type({
      verify_profile_id: type('string.uuid'),
      'call?': UpdateVerifyProfileCallRequestSchema,
      'flashcall?': UpdateVerifyProfileFlashcallRequestSchema,
      'language?': type('string'),
      'name?': type('string'),
      'psd2?': UpdateVerifyProfilePSD2RequestSchema,
      'sms?': UpdateVerifyProfileSMSRequestSchema,
      'webhook_failover_url?': type('string'),
      'webhook_url?': type('string'),
      'whatsapp?': UpdateVerifyProfileWhatsappRequestSchema,
    }),
  )
  .output(VerifyProfileResponseDataWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
