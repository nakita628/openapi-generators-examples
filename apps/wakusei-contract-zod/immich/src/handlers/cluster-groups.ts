import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClusterGroupsRequests = os.getClusterGroupsRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClusterGroupsRequestsId = os.deleteClusterGroupsRequestsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClusterGroupsRequestsIdAccept = os.postClusterGroupsRequestsIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClusterGroupsIdLeave = os.postClusterGroupsIdLeave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterGroupsIdRegeneratePeople = os.postClusterGroupsIdRegeneratePeople.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterGroupsIdRequests = os.getClusterGroupsIdRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putClusterGroupsIdRequests = os.putClusterGroupsIdRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterGroupsIdUsers = os.getClusterGroupsIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
