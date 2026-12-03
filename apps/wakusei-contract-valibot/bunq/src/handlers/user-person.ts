import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserPersonItemId = os.getUserPersonItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserPersonItemId = os.putUserPersonItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
