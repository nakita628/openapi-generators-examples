import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHubs = os.getHubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubs = os.postHubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHubsHubId = os.getHubsHubId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putHubsHubId = os.putHubsHubId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHubsHubId = os.deleteHubsHubId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubsHubIdCopy = os.postHubsHubIdCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubsHubIdManageItems = os.postHubsHubIdManageItems.handler(async ({ input }) => { throw new Error('Not implemented') })
