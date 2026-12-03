import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1SitesSiteIdEnv = os.getApiV1SitesSiteIdEnv.handler(async ({ input }) => { throw new Error('Not implemented') })
