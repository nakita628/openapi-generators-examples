import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListPadsOfAuthor = os.getListPadsOfAuthor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListPadsOfAuthor = os.postListPadsOfAuthor.handler(async ({ input }) => { throw new Error('Not implemented') })
