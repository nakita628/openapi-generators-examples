import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsId = os.putGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsId = os.deleteGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
