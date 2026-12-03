import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DevicePairingCapabilitiesSchema,
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
} from '../components'

export const getDevicePairingCapabilities = os
  .route({
    method: 'GET',
    path: '/devicePairing/capabilities',
    tags: ['External devices'],
    summary: 'Detect experimental external device pairing',
    description:
      'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
    successDescription:
      'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
  })
  .output(DevicePairingCapabilitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicePairingCredentialStatus = os
  .route({
    method: 'POST',
    path: '/devicePairing/credentialStatus',
    tags: ['Device pairing'],
    summary: 'Prove whether a device credential remains authorized',
    description:
      'Experimental. Requires the exact PAT in a JSON body, trusted HTTPS and network ACL compliance. Available even when API or pairing is disabled. Known revoked credentials retain a hash-only proof record; unknown proofs receive a uniform 401. A generic 401 is never a local-vault wipe instruction.',
    successDescription: 'Possession-proven credential state; no PAT or private key is returned.',
  })
  .input(type({ token: type('string').and(/^[a-f0-9]{64}$/) }))
  .output(
    type({
      credential_id: 'number.integer',
      state: "'active' | 'pending' | 'suspended' | 'invalidated'",
      reason: "'revoked' | 'expired' | 'access_removed' | 'keys_changed' | 'not_confirmed' | null",
      expires_at: 'number.integer | null',
      server_time: 'number.integer',
      server_url: 'string.url',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicePairingClaim = os
  .route({
    method: 'POST',
    path: '/devicePairing/claim',
    tags: ['External devices'],
    summary: 'Reserve an immutable external device claim',
    description:
      'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
    successDescription:
      'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
  })
  .input(DevicePairingClaimSchema)
  .output(DevicePairingStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicePairingStatus = os
  .route({
    method: 'POST',
    path: '/devicePairing/status',
    tags: ['External devices'],
    summary: 'Poll a claim using its verifier',
    description:
      'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
    successDescription:
      'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
  })
  .input(DevicePairingProofSchema)
  .output(DevicePairingStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicePairingConsume = os
  .route({
    method: 'POST',
    path: '/devicePairing/consume',
    tags: ['External devices'],
    summary: 'Receive the approved protected credential',
    description:
      'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
    successDescription:
      'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
  })
  .input(DevicePairingProofSchema)
  .output(DevicePairingStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
