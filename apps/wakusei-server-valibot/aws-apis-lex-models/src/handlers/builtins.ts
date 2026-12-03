import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ signature: v.string() }))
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
    v.object({
      locale: v.optional(
        v.picklist([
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
        ]),
      ),
      signatureContains: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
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
    v.object({
      locale: v.optional(
        v.picklist([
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
        ]),
      ),
      signatureContains: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
    }),
  )
  .output(GetBuiltinSlotTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
