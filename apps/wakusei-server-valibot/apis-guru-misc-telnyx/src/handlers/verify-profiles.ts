import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[name]': v.optional(
        v.pipe(v.string(), v.description('Optional filter for profile names.')),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      call: v.optional(CreateVerifyProfileCallRequestSchema),
      flashcall: v.optional(CreateVerifyProfileFlashcallRequestSchema),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
      name: v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] })),
      psd2: v.optional(CreateVerifyProfilePSD2RequestSchema),
      sms: v.optional(CreateVerifyProfileSMSRequestSchema),
      webhook_failover_url: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
      ),
      webhook_url: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
      ),
      whatsapp: v.optional(CreateVerifyProfileWhatsappRequestSchema),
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
  .input(
    v.object({
      verify_profile_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      ),
    }),
  )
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
  .input(
    v.object({
      verify_profile_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      ),
    }),
  )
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
    v.object({
      verify_profile_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      ),
      call: v.optional(UpdateVerifyProfileCallRequestSchema),
      flashcall: v.optional(UpdateVerifyProfileFlashcallRequestSchema),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] }))),
      psd2: v.optional(UpdateVerifyProfilePSD2RequestSchema),
      sms: v.optional(UpdateVerifyProfileSMSRequestSchema),
      webhook_failover_url: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
      ),
      webhook_url: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
      ),
      whatsapp: v.optional(UpdateVerifyProfileWhatsappRequestSchema),
    }),
  )
  .output(VerifyProfileResponseDataWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
