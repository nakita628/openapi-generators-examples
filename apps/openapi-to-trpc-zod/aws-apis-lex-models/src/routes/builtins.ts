import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetBuiltinIntentResponseSchema,
  GetBuiltinIntentsResponseSchema,
  GetBuiltinSlotTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const builtinsRouter = t.router({
  getBuiltinsIntentsSignature: t.procedure
    .input(z.object({ signature: z.string() }))
    .output(GetBuiltinIntentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsIntents: t.procedure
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
        maxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(GetBuiltinIntentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsSlottypes: t.procedure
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
        maxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(GetBuiltinSlotTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
