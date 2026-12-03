import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormrules = os.getFormrules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFormrules = os.postFormrules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormrulesId = os.getFormrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFormrulesId = os.putFormrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFormrulesId = os.deleteFormrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFormrulesId = os.patchFormrulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
