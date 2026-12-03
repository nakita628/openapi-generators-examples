import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPushProviders = os.getPushProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPushProviders = os.postPushProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePushProvidersTypeName = os.deletePushProvidersTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
