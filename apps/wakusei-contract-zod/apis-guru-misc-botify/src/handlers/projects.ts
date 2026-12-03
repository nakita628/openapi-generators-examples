import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectsUsername = os.getProjectsUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator =
  os.postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getProjectsUsernameProjectSlugFilters =
  os.getProjectsUsernameProjectSlugFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsUsernameProjectSlugFiltersIdentifier =
  os.getProjectsUsernameProjectSlugFiltersIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsUsernameProjectSlugUrlsAggs =
  os.postProjectsUsernameProjectSlugUrlsAggs.handler(async ({ input }) => { throw new Error('Not implemented') })
