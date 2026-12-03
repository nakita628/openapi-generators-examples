import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSubaccount = os.postSubaccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubaccount = os.putSubaccount.handler(async ({ input }) => { throw new Error('Not implemented') })
