import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGenaiModels = os.getGenaiModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenaiRoles = os.getGenaiRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGenaiProbe = os.postGenaiProbe.handler(async ({ input }) => { throw new Error('Not implemented') })
