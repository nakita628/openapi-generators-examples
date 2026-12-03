import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaySlips = os.getPaySlips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaySlipsPaySlipID = os.getPaySlipsPaySlipID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaySlipsPaySlipID = os.putPaySlipsPaySlipID.handler(async ({ input }) => { throw new Error('Not implemented') })
