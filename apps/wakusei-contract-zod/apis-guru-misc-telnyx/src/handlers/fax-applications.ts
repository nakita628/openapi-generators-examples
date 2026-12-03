import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFaxApplications = os.getFaxApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxApplications = os.postFaxApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxApplicationsId = os.getFaxApplicationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFaxApplicationsId = os.deleteFaxApplicationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFaxApplicationsId = os.patchFaxApplicationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
