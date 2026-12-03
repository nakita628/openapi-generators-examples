import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOktaAuthProviders = os.getOktaAuthProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOktaAuthProvidersId = os.getOktaAuthProvidersId.handler(async ({ input }) => { throw new Error('Not implemented') })
