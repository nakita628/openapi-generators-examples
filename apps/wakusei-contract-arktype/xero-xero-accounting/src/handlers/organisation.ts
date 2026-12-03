import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganisation = os.getOrganisation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganisationActions = os.getOrganisationActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganisationOrganisationIDCISSettings =
  os.getOrganisationOrganisationIDCISSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
