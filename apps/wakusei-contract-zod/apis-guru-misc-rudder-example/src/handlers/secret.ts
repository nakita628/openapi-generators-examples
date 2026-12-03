import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecret = os.getSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecret = os.postSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecret = os.putSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecretName = os.getSecretName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretName = os.deleteSecretName.handler(async ({ input }) => { throw new Error('Not implemented') })
