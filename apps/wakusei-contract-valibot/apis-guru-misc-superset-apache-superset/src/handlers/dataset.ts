import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataset = os.getDataset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataset = os.postDataset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataset = os.deleteDataset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetInfo = os.getDatasetInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetDistinctColumnName = os.getDatasetDistinctColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatasetExport = os.getDatasetExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasetImport = os.postDatasetImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetRelatedColumnName = os.getDatasetRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatasetPk = os.getDatasetPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatasetPk = os.putDatasetPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatasetPk = os.deleteDatasetPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatasetPkColumnColumnId = os.deleteDatasetPkColumnColumnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDatasetPkMetricMetricId = os.deleteDatasetPkMetricMetricId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDatasetPkRefresh = os.putDatasetPkRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetPkRelatedObjects = os.getDatasetPkRelatedObjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
