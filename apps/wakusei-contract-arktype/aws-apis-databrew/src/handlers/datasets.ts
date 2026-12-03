import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatasets = os.getDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasets = os.postDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetsName = os.getDatasetsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatasetsName = os.putDatasetsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatasetsName = os.deleteDatasetsName.handler(async ({ input }) => { throw new Error('Not implemented') })
