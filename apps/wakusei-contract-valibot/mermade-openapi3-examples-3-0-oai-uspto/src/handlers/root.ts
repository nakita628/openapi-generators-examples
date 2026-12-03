import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetVersionFields = os.getDatasetVersionFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasetVersionRecords = os.postDatasetVersionRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
