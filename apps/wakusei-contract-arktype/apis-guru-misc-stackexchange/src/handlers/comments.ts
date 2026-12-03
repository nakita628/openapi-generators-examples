import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComments = os.getComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommentsIds = os.getCommentsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommentsIdDelete = os.postCommentsIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommentsIdEdit = os.postCommentsIdEdit.handler(async ({ input }) => { throw new Error('Not implemented') })
