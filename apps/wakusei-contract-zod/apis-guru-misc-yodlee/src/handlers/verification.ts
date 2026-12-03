import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerification = os.getVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerification = os.postVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVerification = os.putVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
