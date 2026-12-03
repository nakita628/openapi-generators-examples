import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPublicConfig = os.getPublicConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPublicConfigDefaults = os.getPublicConfigDefaults.handler(async ({ input }) => { throw new Error('Not implemented') })
