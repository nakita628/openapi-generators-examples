import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Assets = os.getV1Assets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameAssets = os.getV1NameAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLikedassets = os.getV1NameLikedassets.handler(async ({ input }) => { throw new Error('Not implemented') })
