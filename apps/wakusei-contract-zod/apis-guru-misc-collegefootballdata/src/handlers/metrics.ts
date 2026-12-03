import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetricsWp = os.getMetricsWp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsWpPregame = os.getMetricsWpPregame.handler(async ({ input }) => { throw new Error('Not implemented') })
