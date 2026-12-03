import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDynamicContents = os.getDynamicContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDynamicContents = os.postDynamicContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDynamicContentsId = os.getDynamicContentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDynamicContentsId = os.putDynamicContentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDynamicContentsId = os.deleteDynamicContentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
