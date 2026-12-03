import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListAuthorsOfPad = os.getListAuthorsOfPad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListAuthorsOfPad = os.postListAuthorsOfPad.handler(async ({ input }) => { throw new Error('Not implemented') })
