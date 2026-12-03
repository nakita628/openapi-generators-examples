import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountIdBuildsStatus = os.getAccountIdBuildsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSlugSites = os.getAccountSlugSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountSlugSites = os.postAccountSlugSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSlugMembers = os.getAccountSlugMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountSlugMembers = os.postAccountSlugMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSlugMembersMemberId = os.getAccountSlugMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountSlugMembersMemberId = os.putAccountSlugMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountSlugMembersMemberId = os.deleteAccountSlugMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
