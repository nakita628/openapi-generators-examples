import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationId = os.getOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
