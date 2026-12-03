import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecrets = os.getSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecrets = os.postSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsSecretID = os.getSecretsSecretID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecretsSecretID = os.postSecretsSecretID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretsSecretID = os.deleteSecretsSecretID.handler(async ({ input }) => { throw new Error('Not implemented') })
