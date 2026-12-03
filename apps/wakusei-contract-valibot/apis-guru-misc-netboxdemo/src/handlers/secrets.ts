import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecretsGenerateRsaKeyPair = os.getSecretsGenerateRsaKeyPair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecretsGetSessionKey = os.postSecretsGetSessionKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsSecretRoles = os.getSecretsSecretRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecretsSecretRoles = os.postSecretsSecretRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsSecretRolesId = os.getSecretsSecretRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecretsSecretRolesId = os.putSecretsSecretRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretsSecretRolesId = os.deleteSecretsSecretRolesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSecretsSecretRolesId = os.patchSecretsSecretRolesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecretsSecrets = os.getSecretsSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecretsSecrets = os.postSecretsSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretsSecretsId = os.getSecretsSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecretsSecretsId = os.putSecretsSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretsSecretsId = os.deleteSecretsSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecretsSecretsId = os.patchSecretsSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
