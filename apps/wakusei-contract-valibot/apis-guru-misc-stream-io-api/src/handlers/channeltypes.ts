import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChanneltypes = os.getChanneltypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChanneltypes = os.postChanneltypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChanneltypesName = os.getChanneltypesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChanneltypesName = os.putChanneltypesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChanneltypesName = os.deleteChanneltypesName.handler(async ({ input }) => { throw new Error('Not implemented') })
