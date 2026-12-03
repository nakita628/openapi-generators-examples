import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFleetMetrics = os.getFleetMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
