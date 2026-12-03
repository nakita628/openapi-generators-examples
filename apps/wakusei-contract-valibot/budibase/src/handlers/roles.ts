import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRolesAssign = os.postRolesAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRolesUnassign = os.postRolesUnassign.handler(async ({ input }) => { throw new Error('Not implemented') })
