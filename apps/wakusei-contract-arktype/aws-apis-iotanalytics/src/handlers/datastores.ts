import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatastores = os.getDatastores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatastores = os.postDatastores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatastoresDatastoreName = os.getDatastoresDatastoreName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDatastoresDatastoreName = os.putDatastoresDatastoreName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDatastoresDatastoreName = os.deleteDatastoresDatastoreName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
