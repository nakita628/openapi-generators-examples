import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecretSecretId = os.getSecretSecretId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecretSecretId = os.putSecretSecretId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecretSecretId = os.deleteSecretSecretId.handler(async ({ input }) => { throw new Error('Not implemented') })
