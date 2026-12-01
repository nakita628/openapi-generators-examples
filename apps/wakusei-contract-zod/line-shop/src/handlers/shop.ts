import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postShopV3Mission = os.postShopV3Mission.handler(async ({ input }) => { throw new Error('Not implemented') })
