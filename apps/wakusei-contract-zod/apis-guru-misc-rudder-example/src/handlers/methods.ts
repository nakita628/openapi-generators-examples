import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMethods = os.getMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMethodsReload = os.postMethodsReload.handler(async ({ input }) => { throw new Error('Not implemented') })
