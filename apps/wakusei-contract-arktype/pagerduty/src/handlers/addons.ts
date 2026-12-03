import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddons = os.getAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddons = os.postAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonsId = os.getAddonsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAddonsId = os.putAddonsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddonsId = os.deleteAddonsId.handler(async ({ input }) => { throw new Error('Not implemented') })
