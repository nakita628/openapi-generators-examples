import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIpsId = os.getIpsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpsId = os.deleteIpsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIpsId = os.patchIpsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsIdAvailable = os.getIpsIdAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsIdCustomdata = os.getIpsIdCustomdata.handler(async ({ input }) => { throw new Error('Not implemented') })
