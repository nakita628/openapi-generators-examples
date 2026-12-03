import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getErrors = os.getErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getErrorsId = os.getErrorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
