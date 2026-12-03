import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTariffComponents = os.getTariffComponents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTariffSlph0 = os.getTariffSlph0.handler(async ({ input }) => { throw new Error('Not implemented') })
