import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListAllPads = os.getListAllPads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListAllPads = os.postListAllPads.handler(async ({ input }) => { throw new Error('Not implemented') })
