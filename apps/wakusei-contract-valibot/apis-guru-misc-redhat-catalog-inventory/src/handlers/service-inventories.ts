import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceInventories = os.getServiceInventories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceInventoriesId = os.getServiceInventoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServiceInventoriesIdTag = os.postServiceInventoriesIdTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceInventoriesIdTags = os.getServiceInventoriesIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServiceInventoriesIdUntag = os.postServiceInventoriesIdUntag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
