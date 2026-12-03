import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        factor_type: v.picklist(['totp', 'phone', 'webauthn']),
        friendly_name: v.optional(v.string()),
        issuer: v.optional(v.pipe(v.string(), v.url())),
        phone: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.string(),
          type: v.picklist(['totp', 'phone', 'webauthn']),
          totp: v.partial(v.object({ qr_code: v.string(), secret: v.string(), uri: v.string() })),
          phone: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdChallenge: t.procedure
    .input(
      v.object({
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        channel: v.optional(v.picklist(['sms', 'whatsapp'])),
      }),
    )
    .output(v.union([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdVerify: t.procedure
    .input(
      v.object({
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        challenge_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        code: v.optional(v.string()),
        webauthn: v.optional(
          v.object({
            type: v.pipe(
              v.picklist(['create', 'request']),
              v.description('Type of WebAuthn operation'),
            ),
            credential_response: v.pipe(
              v.object({}),
              v.description('WebAuthn credential response from the client'),
            ),
          }),
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsFactorId: t.procedure
    .input(
      v.object({
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactorsRecoveryCodes: t.procedure.output(MFARecoveryCodesStatusSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFactorsRecoveryCodes: t.procedure
    .input(
      v.partial(
        v.object({
          friendly_name: v.pipe(
            v.string(),
            v.description(
              "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
            ),
          ),
        }),
      ),
    )
    .output(MFARecoveryCodesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsRecoveryCodes: t.procedure
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodesVerify: t.procedure
    .input(
      v.object({
        code: v.pipe(
          v.string(),
          v.description(
            'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
          ),
          v.metadata({ examples: ['K4M9-X7QP-2AB8-HT3Z'] }),
        ),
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
