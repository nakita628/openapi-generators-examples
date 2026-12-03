import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveRoleFromInstanceProfile =
  os.getActionRemoveRoleFromInstanceProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRemoveRoleFromInstanceProfile =
  os.postActionRemoveRoleFromInstanceProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
