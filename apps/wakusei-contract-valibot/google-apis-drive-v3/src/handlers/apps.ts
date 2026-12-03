import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApps = os.getApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsAppId = os.getAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
