import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRadAnalyst = os.getRadAnalyst.handler(async ({ input }) => { throw new Error('Not implemented') })
