import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAs2Stations = os.getAs2Stations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAs2Stations = os.postAs2Stations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAs2StationsId = os.getAs2StationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAs2StationsId = os.deleteAs2StationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAs2StationsId = os.patchAs2StationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
