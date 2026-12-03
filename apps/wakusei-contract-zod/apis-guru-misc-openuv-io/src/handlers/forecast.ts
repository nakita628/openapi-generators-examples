import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getForecast = os.getForecast.handler(async ({ input }) => { throw new Error('Not implemented') })
