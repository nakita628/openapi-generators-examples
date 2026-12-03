import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClicks = os.getClicks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClicksPg = os.postClicksPg.handler(async ({ input }) => { throw new Error('Not implemented') })
