import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInfoApi = os.getInfoApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInfoStat = os.getInfoStat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInfoStatZone = os.getInfoStatZone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInfoTld = os.getInfoTld.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInfoTldZone = os.getInfoTldZone.handler(async ({ input }) => { throw new Error('Not implemented') })
