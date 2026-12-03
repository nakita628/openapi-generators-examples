import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecrets = os.getSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecrets = os.postSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretsSecretId = os.deleteSecretsSecretId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecretsSecretId = os.patchSecretsSecretId.handler(async ({ input }) => { throw new Error('Not implemented') })
