import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSlack = os.getSlack.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSlack = os.postSlack.handler(async ({ input }) => { throw new Error('Not implemented') })
