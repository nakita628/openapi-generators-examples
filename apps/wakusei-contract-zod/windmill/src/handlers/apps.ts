import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppsHubList = os.getAppsHubList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsHubGetId = os.getAppsHubGetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsHubGetRawId = os.getAppsHubGetRawId.handler(async ({ input }) => { throw new Error('Not implemented') })
