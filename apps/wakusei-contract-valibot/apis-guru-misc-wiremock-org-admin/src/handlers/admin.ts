import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdminMappings = os.getAdminMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminMappings = os.postAdminMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminMappings = os.deleteAdminMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminMappingsFindByMetadata = os.postAdminMappingsFindByMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminMappingsImport = os.postAdminMappingsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminMappingsRemoveByMetadata = os.postAdminMappingsRemoveByMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminMappingsReset = os.postAdminMappingsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminMappingsSave = os.postAdminMappingsSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminMappingsStubMappingId = os.getAdminMappingsStubMappingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminMappingsStubMappingId = os.putAdminMappingsStubMappingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminMappingsStubMappingId = os.deleteAdminMappingsStubMappingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminNearMissesRequest = os.postAdminNearMissesRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminNearMissesRequestPattern = os.postAdminNearMissesRequestPattern.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminRecordingsSnapshot = os.postAdminRecordingsSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminRecordingsStart = os.postAdminRecordingsStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminRecordingsStatus = os.getAdminRecordingsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRecordingsStop = os.postAdminRecordingsStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminRequests = os.getAdminRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminRequests = os.deleteAdminRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRequestsCount = os.postAdminRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRequestsFind = os.postAdminRequestsFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRequestsRemove = os.postAdminRequestsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRequestsRemoveByMetadata = os.postAdminRequestsRemoveByMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminRequestsReset = os.postAdminRequestsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminRequestsUnmatched = os.getAdminRequestsUnmatched.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminRequestsUnmatchedNearMisses = os.getAdminRequestsUnmatchedNearMisses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminRequestsRequestId = os.getAdminRequestsRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminRequestsRequestId = os.deleteAdminRequestsRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminReset = os.postAdminReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminScenarios = os.getAdminScenarios.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminScenariosReset = os.postAdminScenariosReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminSettings = os.postAdminSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminShutdown = os.postAdminShutdown.handler(async ({ input }) => { throw new Error('Not implemented') })
