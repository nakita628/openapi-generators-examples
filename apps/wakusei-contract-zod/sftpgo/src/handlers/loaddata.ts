import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLoaddata = os.getLoaddata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLoaddata = os.postLoaddata.handler(async ({ input }) => { throw new Error('Not implemented') })
