import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotasUsersScans = os.getQuotasUsersScans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotasUsersUsernameScan = os.postQuotasUsersUsernameScan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotasUsersUsernameUsage = os.putQuotasUsersUsernameUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotasUsersUsernameTransferUsage = os.putQuotasUsersUsernameTransferUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuotasFoldersScans = os.getQuotasFoldersScans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotasFoldersNameScan = os.postQuotasFoldersNameScan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotasFoldersNameUsage = os.putQuotasFoldersNameUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
