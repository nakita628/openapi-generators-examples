import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAudiences = os.getAudiences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAudiences = os.postAudiences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudiencesId = os.getAudiencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAudiencesId = os.putAudiencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAudiencesId = os.deleteAudiencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
