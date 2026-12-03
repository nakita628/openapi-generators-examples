import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateKeyPair = os.getActionCreateKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateKeyPair = os.postActionCreateKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
