import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIamRoleIdAssume = os.postIamRoleIdAssume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIamRoleId = os.getIamRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIamRoleId = os.putIamRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIamRoleId = os.deleteIamRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIamRoleIdPolicy = os.putIamRoleIdPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIamRole = os.getIamRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIamRole = os.postIamRole.handler(async ({ input }) => { throw new Error('Not implemented') })
