import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeletePolicy = os.getActionDeletePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeletePolicy = os.postActionDeletePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
