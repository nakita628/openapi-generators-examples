import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSnapshot = os.getActionDeleteSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteSnapshot = os.postActionDeleteSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
