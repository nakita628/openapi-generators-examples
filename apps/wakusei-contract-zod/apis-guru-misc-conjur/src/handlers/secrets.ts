import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecrets = os.getSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsAccountKindIdentifier = os.getSecretsAccountKindIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecretsAccountKindIdentifier = os.postSecretsAccountKindIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
