import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLicense = os.getLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicenseRefresh = os.postLicenseRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
