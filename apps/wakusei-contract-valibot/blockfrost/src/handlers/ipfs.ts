import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIpfsAdd = os.postIpfsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpfsGatewayIPFSPath = os.getIpfsGatewayIPFSPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpfsPinAddIPFSPath = os.postIpfsPinAddIPFSPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpfsPinList = os.getIpfsPinList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpfsPinListIPFSPath = os.getIpfsPinListIPFSPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpfsPinRemoveIPFSPath = os.postIpfsPinRemoveIPFSPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
