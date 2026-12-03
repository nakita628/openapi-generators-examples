import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPolls = os.getPolls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPolls = os.postPolls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPolls = os.patchPolls.handler(async ({ input }) => { throw new Error('Not implemented') })
