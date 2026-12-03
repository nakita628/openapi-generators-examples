import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocationrules = os.getLocationrules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationrules = os.postLocationrules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationrulesId = os.getLocationrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLocationrulesId = os.putLocationrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocationrulesId = os.deleteLocationrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
