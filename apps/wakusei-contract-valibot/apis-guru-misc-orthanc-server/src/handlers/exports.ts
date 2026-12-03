import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExports = os.getExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExports = os.deleteExports.handler(async ({ input }) => { throw new Error('Not implemented') })
