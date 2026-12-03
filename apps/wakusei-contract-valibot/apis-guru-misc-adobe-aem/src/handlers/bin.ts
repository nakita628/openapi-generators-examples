import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBinQuerybuilderJson = os.getBinQuerybuilderJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBinQuerybuilderJson = os.postBinQuerybuilderJson.handler(async ({ input }) => { throw new Error('Not implemented') })
