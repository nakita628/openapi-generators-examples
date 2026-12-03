import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1EmailFree = os.getV1EmailFree.handler(async ({ input }) => { throw new Error('Not implemented') })
