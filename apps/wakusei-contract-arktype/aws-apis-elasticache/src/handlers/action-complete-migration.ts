import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCompleteMigration = os.getActionCompleteMigration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCompleteMigration = os.postActionCompleteMigration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
