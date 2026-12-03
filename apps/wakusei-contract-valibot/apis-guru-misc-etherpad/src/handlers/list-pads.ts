import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListPads = os.getListPads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListPads = os.postListPads.handler(async ({ input }) => { throw new Error('Not implemented') })
