import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[name]': z
        .string()
        .meta({ description: 'Optional filter for profile names.' })
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      call: CreateVerifyProfileCallRequestSchema.exactOptional(),
      flashcall: CreateVerifyProfileFlashcallRequestSchema.exactOptional(),
      language: z
        .string()
        .meta({ examples: ['en-US'] })
        .exactOptional(),
      name: z.string().meta({ examples: ['Test Profile'] }),
      psd2: CreateVerifyProfilePSD2RequestSchema.exactOptional(),
      sms: CreateVerifyProfileSMSRequestSchema.exactOptional(),
      webhook_failover_url: z
        .string()
        .meta({ examples: ['http://example.com/webhook/failover'] })
        .exactOptional(),
      webhook_url: z
        .string()
        .meta({ examples: ['http://example.com/webhook'] })
        .exactOptional(),
      whatsapp: CreateVerifyProfileWhatsappRequestSchema.exactOptional(),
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
    z.object({
      verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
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
    z.object({
      verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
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
    z.object({
      verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      call: UpdateVerifyProfileCallRequestSchema.exactOptional(),
      flashcall: UpdateVerifyProfileFlashcallRequestSchema.exactOptional(),
      language: z
        .string()
        .meta({ examples: ['en-US'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Test Profile'] })
        .exactOptional(),
      psd2: UpdateVerifyProfilePSD2RequestSchema.exactOptional(),
      sms: UpdateVerifyProfileSMSRequestSchema.exactOptional(),
      webhook_failover_url: z
        .string()
        .meta({ examples: ['http://example.com/webhook/failover'] })
        .exactOptional(),
      webhook_url: z
        .string()
        .meta({ examples: ['http://example.com/webhook'] })
        .exactOptional(),
      whatsapp: UpdateVerifyProfileWhatsappRequestSchema.exactOptional(),
    }),
  )
  .output(VerifyProfileResponseDataWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
