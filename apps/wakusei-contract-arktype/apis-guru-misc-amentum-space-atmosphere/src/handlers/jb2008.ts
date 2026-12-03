import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJb2008 = os.getJb2008.handler(async ({ input }) => { throw new Error('Not implemented') })
