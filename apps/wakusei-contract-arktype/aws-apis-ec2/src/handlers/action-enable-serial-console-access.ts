import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableSerialConsoleAccess = os.getActionEnableSerialConsoleAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableSerialConsoleAccess = os.postActionEnableSerialConsoleAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
