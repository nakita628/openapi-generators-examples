import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAreacodes = os.getAreacodes.handler(async ({ input }) => { throw new Error('Not implemented') })
