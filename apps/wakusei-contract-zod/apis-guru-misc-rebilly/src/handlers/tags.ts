import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTags = os.postTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTag = os.getTagsTag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTag = os.deleteTagsTag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTagsTag = os.patchTagsTag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsTagCustomers = os.postTagsTagCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTagCustomers = os.deleteTagsTagCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsTagCustomersCustomerId = os.postTagsTagCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTagsTagCustomersCustomerId = os.deleteTagsTagCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
