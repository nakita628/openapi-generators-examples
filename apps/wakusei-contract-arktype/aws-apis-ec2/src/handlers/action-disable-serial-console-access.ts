import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableSerialConsoleAccess = os.getActionDisableSerialConsoleAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableSerialConsoleAccess = os.postActionDisableSerialConsoleAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
