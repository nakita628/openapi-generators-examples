import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChart = os.getChart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChart = os.postChart.handler(async ({ input }) => { throw new Error('Not implemented') })
