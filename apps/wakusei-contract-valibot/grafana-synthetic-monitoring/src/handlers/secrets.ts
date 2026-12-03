import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecrets = os.getSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecrets = os.postSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsFindByLabels = os.getSecretsFindByLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsId = os.getSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecretsId = os.putSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretsId = os.deleteSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsIdDecrypt = os.getSecretsIdDecrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
