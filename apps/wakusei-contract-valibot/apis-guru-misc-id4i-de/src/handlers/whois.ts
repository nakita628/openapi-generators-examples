import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWhoisId4n = os.getWhoisId4n.handler(async ({ input }) => { throw new Error('Not implemented') })
