import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetPadID = os.getGetPadID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetPadID = os.postGetPadID.handler(async ({ input }) => { throw new Error('Not implemented') })
