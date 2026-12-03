import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserIdDataSources = os.getUserIdDataSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdDataSources = os.postUserIdDataSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdDataSourcesDataSourceId = os.getUserIdDataSourcesDataSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUserIdDataSourcesDataSourceId = os.putUserIdDataSourcesDataSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserIdDataSourcesDataSourceId = os.deleteUserIdDataSourcesDataSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdDataSourcesDataSourceIdDataPointChanges =
  os.getUserIdDataSourcesDataSourceIdDataPointChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdDataSourcesDataSourceIdDatasetsDatasetId =
  os.getUserIdDataSourcesDataSourceIdDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserIdDataSourcesDataSourceIdDatasetsDatasetId =
  os.deleteUserIdDataSourcesDataSourceIdDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserIdDataSourcesDataSourceIdDatasetsDatasetId =
  os.patchUserIdDataSourcesDataSourceIdDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdDatasetAggregate = os.postUserIdDatasetAggregate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdSessions = os.getUserIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserIdSessionsSessionId = os.putUserIdSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserIdSessionsSessionId = os.deleteUserIdSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
