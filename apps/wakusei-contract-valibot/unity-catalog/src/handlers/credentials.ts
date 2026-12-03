import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCredentials = os.getCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCredentials = os.postCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCredentialsName = os.getCredentialsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCredentialsName = os.deleteCredentialsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCredentialsName = os.patchCredentialsName.handler(async ({ input }) => { throw new Error('Not implemented') })
