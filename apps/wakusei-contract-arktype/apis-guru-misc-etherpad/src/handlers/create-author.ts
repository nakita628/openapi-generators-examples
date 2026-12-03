import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreateAuthor = os.getCreateAuthor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreateAuthor = os.postCreateAuthor.handler(async ({ input }) => { throw new Error('Not implemented') })
