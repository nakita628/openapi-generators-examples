import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthnGcpAccountAuthenticate = os.postAuthnGcpAccountAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthnGcpAccountStatus = os.getAuthnGcpAccountStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
