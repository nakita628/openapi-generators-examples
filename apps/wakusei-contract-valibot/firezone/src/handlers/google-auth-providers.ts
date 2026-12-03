import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGoogleAuthProviders = os.getGoogleAuthProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGoogleAuthProvidersId = os.getGoogleAuthProvidersId.handler(async ({ input }) => { throw new Error('Not implemented') })
