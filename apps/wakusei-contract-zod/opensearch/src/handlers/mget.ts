import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMget = os.getMget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMget = os.postMget.handler(async ({ input }) => { throw new Error('Not implemented') })
