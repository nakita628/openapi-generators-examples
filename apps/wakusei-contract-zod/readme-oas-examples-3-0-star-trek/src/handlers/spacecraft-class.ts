import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpacecraftClass = os.getSpacecraftClass.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacecraftClassSearch = os.getSpacecraftClassSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacecraftClassSearch = os.postSpacecraftClassSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
