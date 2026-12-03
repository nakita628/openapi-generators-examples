import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExternalUsersSubmitDeleteJob = os.postExternalUsersSubmitDeleteJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
