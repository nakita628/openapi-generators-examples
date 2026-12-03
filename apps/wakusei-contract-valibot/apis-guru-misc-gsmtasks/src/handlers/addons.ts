import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddons = os.getAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonsId = os.getAddonsId.handler(async ({ input }) => { throw new Error('Not implemented') })
