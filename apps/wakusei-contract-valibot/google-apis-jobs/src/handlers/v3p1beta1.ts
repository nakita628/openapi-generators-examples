import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3p1beta1Name = os.getV3p1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3p1beta1Name = os.deleteV3p1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV3p1beta1Name = os.patchV3p1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3p1beta1NameComplete = os.getV3p1beta1NameComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3p1beta1ParentClientEvents = os.postV3p1beta1ParentClientEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3p1beta1ParentCompanies = os.getV3p1beta1ParentCompanies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3p1beta1ParentCompanies = os.postV3p1beta1ParentCompanies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3p1beta1ParentJobs = os.getV3p1beta1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3p1beta1ParentJobs = os.postV3p1beta1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3p1beta1ParentJobsBatchDelete = os.postV3p1beta1ParentJobsBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3p1beta1ParentJobsSearch = os.postV3p1beta1ParentJobsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3p1beta1ParentJobsSearchForAlert =
  os.postV3p1beta1ParentJobsSearchForAlert.handler(async ({ input }) => { throw new Error('Not implemented') })
