import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DevicePairingCapabilitiesSchema,
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
} from '../components'

const t = initTRPC.create()

export const devicePairingRouter = t.router({
  getDevicePairingCapabilities: t.procedure
    .output(Schema.toStandardSchemaV1(DevicePairingCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingCredentialStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credential_id: Schema.Number.check(Schema.isInt()),
          state: Schema.Literals(['active', 'pending', 'suspended', 'invalidated']),
          reason: Schema.NullOr(
            Schema.Literals([
              'revoked',
              'expired',
              'access_removed',
              'keys_changed',
              'not_confirmed',
            ]),
          ),
          expires_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
          server_time: Schema.Number.check(Schema.isInt()),
          server_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingClaim: t.procedure
    .input(Schema.toStandardSchemaV1(DevicePairingClaimSchema))
    .output(Schema.toStandardSchemaV1(DevicePairingStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DevicePairingProofSchema))
    .output(Schema.toStandardSchemaV1(DevicePairingStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingConsume: t.procedure
    .input(Schema.toStandardSchemaV1(DevicePairingProofSchema))
    .output(Schema.toStandardSchemaV1(DevicePairingStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
