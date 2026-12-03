import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogging = os.getLogging.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLogging = os.putLogging.handler(async ({ input }) => { throw new Error('Not implemented') })
