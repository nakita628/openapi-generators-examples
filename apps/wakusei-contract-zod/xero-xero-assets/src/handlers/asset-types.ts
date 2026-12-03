import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssetTypes = os.getAssetTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetTypes = os.postAssetTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
