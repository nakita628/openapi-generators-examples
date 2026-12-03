import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoles = os.getRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesId = os.getRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
