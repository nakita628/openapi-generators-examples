import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSignalResource = os.getActionSignalResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSignalResource = os.postActionSignalResource.handler(async ({ input }) => { throw new Error('Not implemented') })
