import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetBuiltinIntentResponseSchema,
  GetBuiltinIntentsResponseSchema,
  GetBuiltinSlotTypesResponseSchema,
} from '../components'

export const getBuiltinsIntentsSignature = os
  .route({
    method: 'GET',
    path: '/builtins/intents/{signature}',
    description:
      '<p>Returns information about a built-in intent.</p> <p>This operation requires permission for the <code>lex:GetBuiltinIntent</code> action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ signature: z.string() }))
  .output(GetBuiltinIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuiltinsIntents = os
  .route({
    method: 'GET',
    path: '/builtins/intents/',
    description:
      '<p>Gets a list of built-in intents that meet the specified criteria.</p> <p>This operation requires permission for the <code>lex:GetBuiltinIntents</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      locale: z
        .enum([
          'de-DE',
          'en-AU',
          'en-GB',
          'en-IN',
          'en-US',
          'es-419',
          'es-ES',
          'es-US',
          'fr-FR',
          'fr-CA',
          'it-IT',
          'ja-JP',
          'ko-KR',
        ])
        .exactOptional(),
      signatureContains: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
    }),
  )
  .output(GetBuiltinIntentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuiltinsSlottypes = os
  .route({
    method: 'GET',
    path: '/builtins/slottypes/',
    description:
      '<p>Gets a list of built-in slot types that meet the specified criteria.</p> <p>For a list of built-in slot types, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/slot-type-reference">Slot Type Reference</a> in the <i>Alexa Skills Kit</i>.</p> <p>This operation requires permission for the <code>lex:GetBuiltInSlotTypes</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      locale: z
        .enum([
          'de-DE',
          'en-AU',
          'en-GB',
          'en-IN',
          'en-US',
          'es-419',
          'es-ES',
          'es-US',
          'fr-FR',
          'fr-CA',
          'it-IT',
          'ja-JP',
          'ko-KR',
        ])
        .exactOptional(),
      signatureContains: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
    }),
  )
  .output(GetBuiltinSlotTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
