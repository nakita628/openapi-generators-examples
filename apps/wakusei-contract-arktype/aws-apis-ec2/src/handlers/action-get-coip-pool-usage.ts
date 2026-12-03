import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetCoipPoolUsage = os.getActionGetCoipPoolUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetCoipPoolUsage = os.postActionGetCoipPoolUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
