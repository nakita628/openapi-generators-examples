import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatasets = os.getDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasets = os.postDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetsDatasetId = os.getDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatasetsDatasetId = os.deleteDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatasetsDatasetId = os.patchDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
