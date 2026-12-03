import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFirmwareFirmwareHashAccounts = os.getFirmwareFirmwareHashAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFirmwareFirmwareHashConfigIssues = os.getFirmwareFirmwareHashConfigIssues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFirmwareFirmwareHashExpiredCerts = os.getFirmwareFirmwareHashExpiredCerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFirmwareFirmwareHashPrivateKeys = os.getFirmwareFirmwareHashPrivateKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFirmwareFirmwareHashRisk = os.getFirmwareFirmwareHashRisk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFirmwareFirmwareHashWeakCerts = os.getFirmwareFirmwareHashWeakCerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFirmwareFirmwareHashWeakKeys = os.getFirmwareFirmwareHashWeakKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
