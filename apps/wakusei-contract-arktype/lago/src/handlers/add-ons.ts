import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddOns = os.getAddOns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddOns = os.postAddOns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddOnsCode = os.getAddOnsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAddOnsCode = os.putAddOnsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddOnsCode = os.deleteAddOnsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
