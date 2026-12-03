import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevicePairingCapabilities = os.getDevicePairingCapabilities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDevicePairingCredentialStatus = os.postDevicePairingCredentialStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDevicePairingClaim = os.postDevicePairingClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicePairingStatus = os.postDevicePairingStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicePairingConsume = os.postDevicePairingConsume.handler(async ({ input }) => { throw new Error('Not implemented') })
