import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntitlementsDrops = os.getEntitlementsDrops.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEntitlementsDrops = os.patchEntitlementsDrops.handler(async ({ input }) => { throw new Error('Not implemented') })
