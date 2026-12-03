import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  CreateVerificationResponseSchema,
  ListVerificationsResponseSchema,
  RetrieveVerificationResponseSchema,
  VerifyVerificationCodeResponseSchema,
} from '../components'

export const getVerificationsByPhoneNumberPhoneNumber = os
  .route({
    method: 'GET',
    path: '/verifications/by_phone_number/{phone_number}',
    tags: ['Verify'],
    summary: 'List verifications by phone number',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(
    v.object({
      phone_number: v.pipe(
        v.string(),
        v.description('+E164 formatted phone number.'),
        v.metadata({ examples: ['+13035551234'] }),
      ),
    }),
  )
  .output(ListVerificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsByPhoneNumberPhoneNumberActionsVerify = os
  .route({
    method: 'POST',
    path: '/verifications/by_phone_number/{phone_number}/actions/verify',
    tags: ['Verify'],
    summary: 'Submit a verification code',
    successDescription: 'Expected verify response to a valid request.',
  })
  .input(
    v.object({
      phone_number: v.pipe(
        v.string(),
        v.description('+E164 formatted phone number.'),
        v.metadata({ examples: ['+13035551234'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('This is the code the user submits for verification.'),
        v.metadata({ examples: ['17686'] }),
      ),
    }),
  )
  .output(VerifyVerificationCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsCall = os
  .route({
    method: 'POST',
    path: '/verifications/call',
    tags: ['Verify'],
    summary: 'Trigger a Call verification',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(CreateVerificationRequestCallSchema)
  .output(CreateVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsFlashcall = os
  .route({
    method: 'POST',
    path: '/verifications/flashcall',
    tags: ['Verify'],
    summary: 'Trigger a Flash call verification',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(CreateVerificationRequestFlashcallSchema)
  .output(CreateVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsPsd2 = os
  .route({
    method: 'POST',
    path: '/verifications/psd2',
    tags: ['Verify'],
    summary: 'Trigger a PSD2 verification',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(CreateVerificationRequestPSD2Schema)
  .output(CreateVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsSms = os
  .route({
    method: 'POST',
    path: '/verifications/sms',
    tags: ['Verify'],
    summary: 'Trigger a SMS verification',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(CreateVerificationRequestSMSSchema)
  .output(CreateVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsWhatsapp = os
  .route({
    method: 'POST',
    path: '/verifications/whatsapp',
    tags: ['Verify'],
    summary: 'Trigger a Whatsapp verification',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(CreateVerificationRequestWhatsappSchema)
  .output(CreateVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerificationsVerificationId = os
  .route({
    method: 'GET',
    path: '/verifications/{verification_id}',
    tags: ['Verify'],
    summary: 'Retrieve a verification',
    successDescription: 'Expected verifications response to a valid request.',
  })
  .input(
    v.object({
      verification_id: v.pipe(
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
  .output(RetrieveVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
