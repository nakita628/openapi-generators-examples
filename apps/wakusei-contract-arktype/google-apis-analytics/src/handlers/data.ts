import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataGa = os.getDataGa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataMcf = os.getDataMcf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataRealtime = os.getDataRealtime.handler(async ({ input }) => { throw new Error('Not implemented') })
