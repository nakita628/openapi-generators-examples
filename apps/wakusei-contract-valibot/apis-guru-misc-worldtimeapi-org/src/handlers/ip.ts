import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIp = os.getIp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpIpv4 = os.getIpIpv4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpIpv4Txt = os.getIpIpv4Txt.handler(async ({ input }) => { throw new Error('Not implemented') })
