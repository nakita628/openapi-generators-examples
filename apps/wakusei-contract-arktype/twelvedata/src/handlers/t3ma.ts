import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getT3ma = os.getT3ma.handler(async ({ input }) => { throw new Error('Not implemented') })
