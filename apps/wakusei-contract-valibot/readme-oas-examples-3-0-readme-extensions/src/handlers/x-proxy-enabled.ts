import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXProxyEnabled = os.postXProxyEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchXProxyEnabled = os.patchXProxyEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
