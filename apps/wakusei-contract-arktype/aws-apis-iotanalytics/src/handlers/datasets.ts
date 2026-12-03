import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatasets = os.getDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasets = os.postDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetsDatasetNameContent = os.getDatasetsDatasetNameContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDatasetsDatasetNameContent = os.postDatasetsDatasetNameContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDatasetsDatasetNameContent = os.deleteDatasetsDatasetNameContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatasetsDatasetName = os.getDatasetsDatasetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatasetsDatasetName = os.putDatasetsDatasetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatasetsDatasetName = os.deleteDatasetsDatasetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatasetsDatasetNameContents = os.getDatasetsDatasetNameContents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
