import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApplications = os.postApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationsAppId = os.getApplicationsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApplicationsAppId = os.putApplicationsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApplicationsAppId = os.deleteApplicationsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplicationsAppIdUnpublish = os.postApplicationsAppIdUnpublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApplicationsAppIdPublish = os.postApplicationsAppIdPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApplicationsAppIdImport = os.postApplicationsAppIdImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApplicationsAppIdExport = os.postApplicationsAppIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApplicationsSearch = os.postApplicationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
