import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMinusDi = os.getMinusDi.handler(async ({ input }) => { throw new Error('Not implemented') })
