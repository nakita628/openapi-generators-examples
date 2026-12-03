import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1EmailDisposable = os.getV1EmailDisposable.handler(async ({ input }) => { throw new Error('Not implemented') })
