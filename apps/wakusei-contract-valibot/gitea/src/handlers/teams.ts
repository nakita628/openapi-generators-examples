import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsId = os.getTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsId = os.deleteTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTeamsId = os.patchTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdActivitiesFeeds = os.getTeamsIdActivitiesFeeds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsIdMembers = os.getTeamsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdMembersUsername = os.getTeamsIdMembersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTeamsIdMembersUsername = os.putTeamsIdMembersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamsIdMembersUsername = os.deleteTeamsIdMembersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsIdRepos = os.getTeamsIdRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdReposOrgRepo = os.getTeamsIdReposOrgRepo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsIdReposOrgRepo = os.putTeamsIdReposOrgRepo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsIdReposOrgRepo = os.deleteTeamsIdReposOrgRepo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
