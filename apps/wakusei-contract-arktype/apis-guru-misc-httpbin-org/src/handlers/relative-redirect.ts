import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRelativeRedirectN = os.getRelativeRedirectN.handler(async ({ input }) => { throw new Error('Not implemented') })
