import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCompliance = os.getCompliance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCompliance = os.patchCompliance.handler(async ({ input }) => { throw new Error('Not implemented') })
