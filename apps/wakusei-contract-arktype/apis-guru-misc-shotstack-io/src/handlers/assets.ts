import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssetsRenderId = os.getAssetsRenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsId = os.getAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsId = os.deleteAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
