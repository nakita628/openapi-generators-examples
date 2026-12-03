import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateAccountPasswordPolicy = os.getActionUpdateAccountPasswordPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateAccountPasswordPolicy =
  os.postActionUpdateAccountPasswordPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
