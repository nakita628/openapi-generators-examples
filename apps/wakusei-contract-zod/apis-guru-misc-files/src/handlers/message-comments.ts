import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessageComments = os.getMessageComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageComments = os.postMessageComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessageCommentsId = os.getMessageCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessageCommentsId = os.deleteMessageCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMessageCommentsId = os.patchMessageCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
