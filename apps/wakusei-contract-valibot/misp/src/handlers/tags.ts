import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsViewTagId = os.getTagsViewTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsAdd = os.postTagsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsDeleteTagId = os.postTagsDeleteTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsEditTagId = os.postTagsEditTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsSearchTagSearchTerm = os.getTagsSearchTagSearchTerm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
