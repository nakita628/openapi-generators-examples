import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImages = os.getImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImages = os.postImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesId = os.getImagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImagesId = os.deleteImagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
