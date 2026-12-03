import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAudiences = os.getAudiences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudiencesID = os.getAudiencesID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAudiencesIDMemberships = os.postAudiencesIDMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
