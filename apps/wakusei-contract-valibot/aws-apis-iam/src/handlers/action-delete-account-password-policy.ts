import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAccountPasswordPolicy = os.getActionDeleteAccountPasswordPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteAccountPasswordPolicy =
  os.postActionDeleteAccountPasswordPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
