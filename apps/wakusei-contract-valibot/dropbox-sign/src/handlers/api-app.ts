import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiApp = os.postApiApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppClientId = os.getApiAppClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiAppClientId = os.putApiAppClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiAppClientId = os.deleteApiAppClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAppList = os.getApiAppList.handler(async ({ input }) => { throw new Error('Not implemented') })
