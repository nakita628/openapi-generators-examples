import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putPrivateNetworkIdAttach = os.putPrivateNetworkIdAttach.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPrivateNetworkIdUpdateIp = os.putPrivateNetworkIdUpdateIp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrivateNetwork = os.getPrivateNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrivateNetwork = os.postPrivateNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPrivateNetworkIdDetach = os.putPrivateNetworkIdDetach.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrivateNetworkId = os.getPrivateNetworkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPrivateNetworkId = os.putPrivateNetworkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrivateNetworkId = os.deletePrivateNetworkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrivateNetworkIdField = os.deletePrivateNetworkIdField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
