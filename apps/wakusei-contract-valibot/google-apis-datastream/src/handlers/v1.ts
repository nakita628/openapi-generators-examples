import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameFetchStaticIps = os.getV1NameFetchStaticIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectStartBackfillJob = os.postV1ObjectStartBackfillJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectStopBackfillJob = os.postV1ObjectStopBackfillJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentConnectionProfiles = os.getV1ParentConnectionProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentConnectionProfiles = os.postV1ParentConnectionProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentConnectionProfilesDiscover =
  os.postV1ParentConnectionProfilesDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentObjects = os.getV1ParentObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentObjectsLookup = os.postV1ParentObjectsLookup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentPrivateConnections = os.getV1ParentPrivateConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentPrivateConnections = os.postV1ParentPrivateConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentRoutes = os.getV1ParentRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRoutes = os.postV1ParentRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentStreams = os.getV1ParentStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentStreams = os.postV1ParentStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
