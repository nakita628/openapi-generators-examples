import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPredictCarPrice = os.getPredictCarPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPredictCarUkFmv = os.getPredictCarUkFmv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPredictCarUkPrice = os.getPredictCarUkPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
