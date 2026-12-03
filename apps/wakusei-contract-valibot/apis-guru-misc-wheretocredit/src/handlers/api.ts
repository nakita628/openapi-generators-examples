import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApi10Calculate = os.postApi10Calculate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApi10Programs = os.getApi10Programs.handler(async ({ input }) => { throw new Error('Not implemented') })
