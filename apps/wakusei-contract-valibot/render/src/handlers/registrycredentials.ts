import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistrycredentials = os.getRegistrycredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegistrycredentials = os.postRegistrycredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrycredentialsRegistryCredentialId =
  os.getRegistrycredentialsRegistryCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegistrycredentialsRegistryCredentialId =
  os.deleteRegistrycredentialsRegistryCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRegistrycredentialsRegistryCredentialId =
  os.patchRegistrycredentialsRegistryCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
