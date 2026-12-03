import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAs2Partners = os.getAs2Partners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAs2Partners = os.postAs2Partners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAs2PartnersId = os.getAs2PartnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAs2PartnersId = os.deleteAs2PartnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAs2PartnersId = os.patchAs2PartnersId.handler(async ({ input }) => { throw new Error('Not implemented') })
