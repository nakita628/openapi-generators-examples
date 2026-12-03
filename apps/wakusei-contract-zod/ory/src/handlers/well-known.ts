import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWellKnownChangePassword = os.getWellKnownChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWellKnownOryWebauthnJs = os.getWellKnownOryWebauthnJs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
