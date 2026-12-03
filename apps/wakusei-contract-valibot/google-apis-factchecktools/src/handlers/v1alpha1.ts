import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alpha1ClaimsSearch = os.getV1alpha1ClaimsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1Pages = os.getV1alpha1Pages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1Pages = os.postV1alpha1Pages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1Name = os.getV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1alpha1Name = os.putV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha1Name = os.deleteV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
