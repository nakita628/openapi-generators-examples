import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsIdJson = os.getGroupsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsIdJson = os.putGroupsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIdMembersJson = os.getGroupsIdMembersJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsIdMembersJson = os.putGroupsIdMembersJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsIdMembersJson = os.deleteGroupsIdMembersJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
