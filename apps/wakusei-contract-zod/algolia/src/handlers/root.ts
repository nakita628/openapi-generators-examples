import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPath = os.getPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPath = os.postPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPath = os.putPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePath = os.deletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
