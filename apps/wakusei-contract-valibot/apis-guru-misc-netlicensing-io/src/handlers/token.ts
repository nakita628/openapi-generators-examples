import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getToken = os.getToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToken = os.postToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokenTokenNumber = os.getTokenTokenNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTokenTokenNumber = os.deleteTokenTokenNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
