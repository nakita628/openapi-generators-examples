import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1ValidationSingle = os.getV1ValidationSingle.handler(async ({ input }) => { throw new Error('Not implemented') })
