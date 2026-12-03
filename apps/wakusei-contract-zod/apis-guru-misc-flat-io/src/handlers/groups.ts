import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsGroup = os.getGroupsGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupScores = os.getGroupsGroupScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupUsers = os.getGroupsGroupUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
