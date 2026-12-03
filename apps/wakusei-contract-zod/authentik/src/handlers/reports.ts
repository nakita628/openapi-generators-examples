import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportsExports = os.getReportsExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsExportsId = os.getReportsExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsExportsId = os.deleteReportsExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
