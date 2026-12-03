import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetBuiltinIntentResponseSchema,
  GetBuiltinIntentsResponseSchema,
  GetBuiltinSlotTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const builtinsRouter = t.router({
  getBuiltinsIntentsSignature: t.procedure
    .input(v.object({ signature: v.string() }))
    .output(GetBuiltinIntentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsIntents: t.procedure
    .input(
      v.partial(
        v.object({
          locale: v.picklist([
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
          signatureContains: v.string(),
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        }),
      ),
    )
    .output(GetBuiltinIntentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsSlottypes: t.procedure
    .input(
      v.partial(
        v.object({
          locale: v.picklist([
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
          signatureContains: v.string(),
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        }),
      ),
    )
    .output(GetBuiltinSlotTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
