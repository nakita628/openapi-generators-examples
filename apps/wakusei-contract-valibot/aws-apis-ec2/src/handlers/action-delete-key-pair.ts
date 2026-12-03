import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteKeyPair = os.getActionDeleteKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteKeyPair = os.postActionDeleteKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
