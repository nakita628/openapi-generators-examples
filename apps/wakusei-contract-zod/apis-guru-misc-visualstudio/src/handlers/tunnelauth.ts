import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTunnelauth = os.getTunnelauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTunnelauth = os.postTunnelauth.handler(async ({ input }) => { throw new Error('Not implemented') })
