import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postItemFamiliesItemFamilyIdDelete = os.postItemFamiliesItemFamilyIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getItemFamilies = os.getItemFamilies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemFamilies = os.postItemFamilies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemFamiliesItemFamilyId = os.getItemFamiliesItemFamilyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postItemFamiliesItemFamilyId = os.postItemFamiliesItemFamilyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
