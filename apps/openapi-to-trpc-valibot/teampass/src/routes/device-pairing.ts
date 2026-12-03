import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DevicePairingCapabilitiesSchema,
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
} from '../components'

const t = initTRPC.create()

export const devicePairingRouter = t.router({
  getDevicePairingCapabilities: t.procedure.output(DevicePairingCapabilitiesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDevicePairingCredentialStatus: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }))
    .output(
      v.object({
        credential_id: v.pipe(v.number(), v.integer()),
        state: v.picklist(['active', 'pending', 'suspended', 'invalidated']),
        reason: v.nullable(
          v.picklist(['revoked', 'expired', 'access_removed', 'keys_changed', 'not_confirmed']),
        ),
        expires_at: v.nullable(v.pipe(v.number(), v.integer())),
        server_time: v.pipe(v.number(), v.integer()),
        server_url: v.pipe(v.string(), v.url()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingClaim: t.procedure
    .input(DevicePairingClaimSchema)
    .output(DevicePairingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingStatus: t.procedure
    .input(DevicePairingProofSchema)
    .output(DevicePairingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingConsume: t.procedure
    .input(DevicePairingProofSchema)
    .output(DevicePairingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
