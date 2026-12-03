import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganisations = os.getOrganisations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganisationsViewOrganisationId = os.getOrganisationsViewOrganisationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
