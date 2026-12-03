import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPartners = os.getPartners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPartners = os.postPartners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPartnersId = os.getPartnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPartnersId = os.putPartnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePartnersId = os.deletePartnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
