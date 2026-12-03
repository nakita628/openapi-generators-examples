import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteUserGroup = os.getActionDeleteUserGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteUserGroup = os.postActionDeleteUserGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
