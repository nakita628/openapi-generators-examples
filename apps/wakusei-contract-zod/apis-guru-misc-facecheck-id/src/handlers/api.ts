import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiDeletePic = os.postApiDeletePic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiInfo = os.postApiInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSearch = os.postApiSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadPic = os.postApiUploadPic.handler(async ({ input }) => { throw new Error('Not implemented') })
