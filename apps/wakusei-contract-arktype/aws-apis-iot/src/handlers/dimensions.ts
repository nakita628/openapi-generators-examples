import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDimensionsName = os.getDimensionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDimensionsName = os.postDimensionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDimensionsName = os.deleteDimensionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDimensionsName = os.patchDimensionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDimensions = os.getDimensions.handler(async ({ input }) => { throw new Error('Not implemented') })
