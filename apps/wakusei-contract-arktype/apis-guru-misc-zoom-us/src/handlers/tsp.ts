import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTsp = os.getTsp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTsp = os.patchTsp.handler(async ({ input }) => { throw new Error('Not implemented') })
