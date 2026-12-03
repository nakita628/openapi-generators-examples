import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUrlsTrackingDomains = os.postUrlsTrackingDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUrlsAddTrackingDomain = os.postUrlsAddTrackingDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUrlsCheckTrackingDomain = os.postUrlsCheckTrackingDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUrlsDeleteTrackingDomain = os.postUrlsDeleteTrackingDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
