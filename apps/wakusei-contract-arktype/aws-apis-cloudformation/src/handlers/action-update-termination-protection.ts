import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateTerminationProtection = os.getActionUpdateTerminationProtection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateTerminationProtection =
  os.postActionUpdateTerminationProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
