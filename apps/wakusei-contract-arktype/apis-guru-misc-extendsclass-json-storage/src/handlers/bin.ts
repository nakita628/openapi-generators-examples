import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBin = os.postBin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBinId = os.getBinId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBinId = os.putBinId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBinId = os.deleteBinId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBinId = os.patchBinId.handler(async ({ input }) => { throw new Error('Not implemented') })
