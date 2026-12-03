import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatasetsv2 = os.getDatasetsv2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasetsv2 = os.postDatasetsv2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetsv2DatasetId = os.getDatasetsv2DatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatasetsv2DatasetId = os.putDatasetsv2DatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatasetsv2DatasetId = os.deleteDatasetsv2DatasetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
