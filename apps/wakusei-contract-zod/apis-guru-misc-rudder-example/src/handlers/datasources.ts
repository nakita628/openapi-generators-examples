import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatasources = os.getDatasources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatasources = os.putDatasources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasourcesReload = os.postDatasourcesReload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasourcesReloadDatasourceId = os.postDatasourcesReloadDatasourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatasourcesDatasourceId = os.getDatasourcesDatasourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDatasourcesDatasourceId = os.postDatasourcesDatasourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDatasourcesDatasourceId = os.deleteDatasourcesDatasourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
