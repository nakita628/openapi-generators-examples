import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCongress = os.getCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCongressCongress = os.getCongressCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCongressCurrent = os.getCongressCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
