import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListRoleTags = os.getActionListRoleTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListRoleTags = os.postActionListRoleTags.handler(async ({ input }) => { throw new Error('Not implemented') })
