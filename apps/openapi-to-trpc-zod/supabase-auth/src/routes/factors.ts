import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenResponseSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  TOTPPhoneChallengeResponseSchema,
  WebAuthnChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactors: t.procedure
    .input(
      z.object({
        factor_type: z.enum(['totp', 'phone', 'webauthn']),
        friendly_name: z.string().exactOptional(),
        issuer: z.url().exactOptional(),
        phone: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().exactOptional(),
        type: z.enum(['totp', 'phone', 'webauthn']).exactOptional(),
        totp: z
          .object({
            qr_code: z.string().exactOptional(),
            secret: z.string().exactOptional(),
            uri: z.string().exactOptional(),
          })
          .exactOptional(),
        phone: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdChallenge: t.procedure
    .input(z.object({ factorId: z.uuid(), channel: z.enum(['sms', 'whatsapp']).exactOptional() }))
    .output(z.xor([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdVerify: t.procedure
    .input(
      z.object({
        factorId: z.uuid(),
        challenge_id: z.uuid(),
        code: z.string().exactOptional(),
        webauthn: z
          .object({
            type: z.enum(['create', 'request']).meta({ description: 'Type of WebAuthn operation' }),
            credential_response: z
              .object({})
              .meta({ description: 'WebAuthn credential response from the client' }),
          })
          .exactOptional(),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsFactorId: t.procedure
    .input(z.object({ factorId: z.uuid() }))
    .output(
      z.object({
        id: z
          .uuid()
          .meta({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactorsRecoveryCodes: t.procedure.output(MFARecoveryCodesStatusSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFactorsRecoveryCodes: t.procedure
    .input(
      z.object({
        friendly_name: z
          .string()
          .meta({
            description:
              "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
          })
          .exactOptional(),
      }),
    )
    .output(MFARecoveryCodesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsRecoveryCodes: t.procedure
    .output(
      z.object({
        id: z
          .uuid()
          .meta({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodesVerify: t.procedure
    .input(
      z.object({
        code: z
          .string()
          .meta({
            description:
              'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
            examples: ['K4M9-X7QP-2AB8-HT3Z'],
          }),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodesRegenerate: t.procedure
    .output(MFARecoveryCodesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
