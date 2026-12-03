import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLog10 = os.getLog10.handler(async ({ input }) => { throw new Error('Not implemented') })
