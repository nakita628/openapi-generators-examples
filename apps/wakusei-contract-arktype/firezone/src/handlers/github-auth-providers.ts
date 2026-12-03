import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGithubAuthProvidersId = os.getGithubAuthProvidersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubAuthProviders = os.getGithubAuthProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
