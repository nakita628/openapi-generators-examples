import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getXpack = os.getXpack.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getXpackUsage = os.getXpackUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
