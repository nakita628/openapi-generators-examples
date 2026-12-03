import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1 = os.getV1.handler(async ({ input }) => { throw new Error('Not implemented') })
