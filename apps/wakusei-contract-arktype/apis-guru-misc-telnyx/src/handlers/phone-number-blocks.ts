import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPhoneNumberBlocksJobs = os.getPhoneNumberBlocksJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumberBlocksJobsDeletePhoneNumberBlock =
  os.postPhoneNumberBlocksJobsDeletePhoneNumberBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumberBlocksJobsId = os.getPhoneNumberBlocksJobsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
