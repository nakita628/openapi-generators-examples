import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsCurrentCustomDomains = os.getTeamsCurrentCustomDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsCurrentCustomDomains = os.postTeamsCurrentCustomDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamsCurrentCustomDomainsDomainId =
  os.deleteTeamsCurrentCustomDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
