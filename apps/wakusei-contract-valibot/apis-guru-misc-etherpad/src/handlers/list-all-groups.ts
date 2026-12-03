import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListAllGroups = os.getListAllGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListAllGroups = os.postListAllGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
