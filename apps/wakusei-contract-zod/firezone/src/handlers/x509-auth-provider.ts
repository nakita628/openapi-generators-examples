import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getX509AuthProvider = os.getX509AuthProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
