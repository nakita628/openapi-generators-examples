import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServices = os.getServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesCount = os.getServicesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesLabels = os.getServicesLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesSearch = os.getServicesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesId = os.getServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesId = os.deleteServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesIdMetadata = os.putServicesIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesIdOperation = os.putServicesIdOperation.handler(async ({ input }) => { throw new Error('Not implemented') })
