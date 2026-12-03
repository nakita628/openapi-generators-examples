import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCredentials = os.getCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCredentials = os.postCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCredentialsId = os.getCredentialsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCredentialsId = os.putCredentialsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCredentialsId = os.deleteCredentialsId.handler(async ({ input }) => { throw new Error('Not implemented') })
