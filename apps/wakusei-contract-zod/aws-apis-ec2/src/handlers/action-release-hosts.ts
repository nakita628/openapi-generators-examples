import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReleaseHosts = os.getActionReleaseHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionReleaseHosts = os.postActionReleaseHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
