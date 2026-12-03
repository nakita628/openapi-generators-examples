import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobsExport = os.getJobsExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsExportExportId = os.getJobsExportExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
