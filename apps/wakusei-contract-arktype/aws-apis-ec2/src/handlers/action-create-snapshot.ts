import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSnapshot = os.getActionCreateSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateSnapshot = os.postActionCreateSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
