import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessionCreateName = os.getSessionCreateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSessionGetName = os.getSessionGetName.handler(async ({ input }) => { throw new Error('Not implemented') })
