import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGroupsV1GroupsGroupIdArchive = os.postGroupsV1GroupsGroupIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
