import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateStorageLocation = os.getActionCreateStorageLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateStorageLocation = os.postActionCreateStorageLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
