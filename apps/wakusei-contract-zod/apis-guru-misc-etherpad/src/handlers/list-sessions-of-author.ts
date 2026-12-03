import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListSessionsOfAuthor = os.getListSessionsOfAuthor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListSessionsOfAuthor = os.postListSessionsOfAuthor.handler(async ({ input }) => { throw new Error('Not implemented') })
