import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComments = os.getComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComments = os.postComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommentsId = os.getCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCommentsIdRead = os.patchCommentsIdRead.handler(async ({ input }) => { throw new Error('Not implemented') })
