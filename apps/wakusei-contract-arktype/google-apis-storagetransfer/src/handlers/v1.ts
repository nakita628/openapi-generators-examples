import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1GoogleServiceAccountsProjectId = os.getV1GoogleServiceAccountsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectIdAgentPools = os.getV1ProjectsProjectIdAgentPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsProjectIdAgentPools = os.postV1ProjectsProjectIdAgentPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TransferJobs = os.getV1TransferJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TransferJobs = os.postV1TransferJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JobName = os.getV1JobName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1JobName = os.deleteV1JobName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1JobName = os.patchV1JobName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobNameRun = os.postV1JobNameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NamePause = os.postV1NamePause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameResume = os.postV1NameResume.handler(async ({ input }) => { throw new Error('Not implemented') })
