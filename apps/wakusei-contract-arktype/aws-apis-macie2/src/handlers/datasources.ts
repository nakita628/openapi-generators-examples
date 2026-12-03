import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDatasourcesS3 = os.postDatasourcesS3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatasourcesS3Statistics = os.postDatasourcesS3Statistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDatasourcesSearchResources = os.postDatasourcesSearchResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
