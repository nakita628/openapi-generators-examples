import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDataStudioDataSource202609 = os.postDataStudioDataSource202609.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataStudioDataSource202609DatasourceId =
  os.getDataStudioDataSource202609DatasourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDataStudioDataSource202609DatasourceId =
  os.putDataStudioDataSource202609DatasourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataStudioDataSource202609DatasourceId =
  os.deleteDataStudioDataSource202609DatasourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
