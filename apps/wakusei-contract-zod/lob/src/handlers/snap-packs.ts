import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSnapPacksSnapPackId = os.getSnapPacksSnapPackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSnapPacksSnapPackId = os.deleteSnapPacksSnapPackId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSnapPacks = os.getSnapPacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapPacks = os.postSnapPacks.handler(async ({ input }) => { throw new Error('Not implemented') })
