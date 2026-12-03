import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReady = os.getReady.handler(async ({ input }) => { throw new Error('Not implemented') })
