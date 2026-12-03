import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMarketsThis = os.getMarketsThis.handler(async ({ input }) => { throw new Error('Not implemented') })
