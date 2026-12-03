import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountInfo202609ActivityAuditLogs =
  os.getAccountInfo202609ActivityAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInfo202609ActivityLogin = os.getAccountInfo202609ActivityLogin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountInfo202609ActivitySecurity = os.getAccountInfo202609ActivitySecurity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
