import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSavedQuery = os.getSavedQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSavedQuery = os.postSavedQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSavedQuery = os.deleteSavedQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSavedQueryInfo = os.getSavedQueryInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSavedQueryDistinctColumnName = os.getSavedQueryDistinctColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSavedQueryExport = os.getSavedQueryExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSavedQueryImport = os.postSavedQueryImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSavedQueryRelatedColumnName = os.getSavedQueryRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSavedQueryPk = os.getSavedQueryPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSavedQueryPk = os.putSavedQueryPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSavedQueryPk = os.deleteSavedQueryPk.handler(async ({ input }) => { throw new Error('Not implemented') })
