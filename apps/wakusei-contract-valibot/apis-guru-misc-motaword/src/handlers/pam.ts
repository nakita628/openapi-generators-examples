import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPamChat = os.postPamChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPamProfilesClientClientId = os.getPamProfilesClientClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPamProjectsProjectIdCompletionReport =
  os.getPamProjectsProjectIdCompletionReport.handler(async ({ input }) => { throw new Error('Not implemented') })
