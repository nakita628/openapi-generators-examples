import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetTypeConfiguration = os.getActionSetTypeConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetTypeConfiguration = os.postActionSetTypeConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
