import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationsOrganizationTailnets = os.getOrganizationsOrganizationTailnets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsOrganizationTailnets =
  os.postOrganizationsOrganizationTailnets.handler(async ({ input }) => { throw new Error('Not implemented') })
