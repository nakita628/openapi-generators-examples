import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRedirectN = os.getRedirectN.handler(async ({ input }) => { throw new Error('Not implemented') })
