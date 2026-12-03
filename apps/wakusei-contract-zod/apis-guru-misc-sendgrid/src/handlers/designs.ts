import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDesigns = os.getDesigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDesigns = os.postDesigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDesignsPreBuilts = os.getDesignsPreBuilts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDesignsPreBuiltsId = os.getDesignsPreBuiltsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDesignsPreBuiltsId = os.postDesignsPreBuiltsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDesignsId = os.getDesignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDesignsId = os.postDesignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDesignsId = os.deleteDesignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDesignsId = os.patchDesignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
