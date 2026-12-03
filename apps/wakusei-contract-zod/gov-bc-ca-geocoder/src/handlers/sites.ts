import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSitesNearOutputFormat = os.getSitesNearOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesNearestOutputFormat = os.getSitesNearestOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesWithinOutputFormat = os.getSitesWithinOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesSiteIDOutputFormat = os.getSitesSiteIDOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesSiteIDSubsitesOutputFormat = os.getSitesSiteIDSubsitesOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
