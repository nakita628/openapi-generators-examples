import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsName = os.getGroupsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsName = os.putGroupsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsName = os.deleteGroupsName.handler(async ({ input }) => { throw new Error('Not implemented') })
