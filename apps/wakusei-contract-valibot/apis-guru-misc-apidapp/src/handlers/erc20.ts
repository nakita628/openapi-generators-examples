import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getErc20 = os.getErc20.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postErc20 = os.postErc20.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getErc20Address = os.getErc20Address.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postErc20Address = os.postErc20Address.handler(async ({ input }) => { throw new Error('Not implemented') })
