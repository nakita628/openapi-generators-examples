import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHlc3 = os.getHlc3.handler(async ({ input }) => { throw new Error('Not implemented') })
