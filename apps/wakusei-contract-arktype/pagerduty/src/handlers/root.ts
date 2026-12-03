import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEntityTypeIdChangeTags = os.postEntityTypeIdChangeTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEntityTypeIdTags = os.getEntityTypeIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
