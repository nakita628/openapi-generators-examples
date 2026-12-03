import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSslcertificaterequests = os.getSslcertificaterequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSslcertificaterequests = os.postSslcertificaterequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSslcertificaterequestsId = os.getSslcertificaterequestsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSslcertificaterequestsId = os.putSslcertificaterequestsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
