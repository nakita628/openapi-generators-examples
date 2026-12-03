import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsNameJson = os.getGroupsNameJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsIdJson = os.putGroupsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsByIdIdJson = os.getGroupsByIdIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsNameMembersJson = os.getGroupsNameMembersJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsIdMembersJson = os.putGroupsIdMembersJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsIdMembersJson = os.deleteGroupsIdMembersJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
