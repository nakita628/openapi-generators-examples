import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListEndpointsByPlatformApplication =
  os.getActionListEndpointsByPlatformApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListEndpointsByPlatformApplication =
  os.postActionListEndpointsByPlatformApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
