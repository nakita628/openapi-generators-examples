import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListSavedRevisions = os.getListSavedRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListSavedRevisions = os.postListSavedRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
