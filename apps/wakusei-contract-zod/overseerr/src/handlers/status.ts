import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatus = os.getStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusAppdata = os.getStatusAppdata.handler(async ({ input }) => { throw new Error('Not implemented') })
