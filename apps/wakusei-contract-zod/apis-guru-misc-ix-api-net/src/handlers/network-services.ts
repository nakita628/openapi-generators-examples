import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworkServices = os.getNetworkServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetworkServices = os.postNetworkServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworkServicesId = os.getNetworkServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNetworkServicesId = os.putNetworkServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNetworkServicesId = os.deleteNetworkServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNetworkServicesId = os.patchNetworkServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworkServicesIdCancellationPolicy =
  os.getNetworkServicesIdCancellationPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworkServicesIdChangeRequest = os.getNetworkServicesIdChangeRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNetworkServicesIdChangeRequest = os.postNetworkServicesIdChangeRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNetworkServicesIdChangeRequest = os.deleteNetworkServicesIdChangeRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
