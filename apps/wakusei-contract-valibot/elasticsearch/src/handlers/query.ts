import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQueryAsync = os.postQueryAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryAsyncId = os.getQueryAsyncId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueryAsyncId = os.deleteQueryAsyncId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryAsyncIdStop = os.postQueryAsyncIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryDataSourceName = os.getQueryDataSourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQueryDataSourceName = os.putQueryDataSourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueryDataSourceName = os.deleteQueryDataSourceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueryDatasetName = os.getQueryDatasetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQueryDatasetName = os.putQueryDatasetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueryDatasetName = os.deleteQueryDatasetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryViewName = os.getQueryViewName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQueryViewName = os.putQueryViewName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueryViewName = os.deleteQueryViewName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryDataSource = os.getQueryDataSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryDataset = os.getQueryDataset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryQueriesId = os.getQueryQueriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryView = os.getQueryView.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryQueries = os.getQueryQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuery = os.postQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
