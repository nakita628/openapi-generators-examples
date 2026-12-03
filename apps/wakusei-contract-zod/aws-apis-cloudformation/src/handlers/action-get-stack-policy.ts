import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetStackPolicy = os.getActionGetStackPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetStackPolicy = os.postActionGetStackPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
