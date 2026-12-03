import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) }))
    .output(
      z.object({
        credential_id: z.int(),
        state: z.enum(['active', 'pending', 'suspended', 'invalidated']),
        reason: z
          .enum(['revoked', 'expired', 'access_removed', 'keys_changed', 'not_confirmed'])
          .nullable(),
        expires_at: z.int().nullable(),
        server_time: z.int(),
        server_url: z.url(),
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
