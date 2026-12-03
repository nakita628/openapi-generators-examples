import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReportsV4 = os.postReportsV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsV4Health = os.getReportsV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsV4Version = os.getReportsV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsV4ReportId = os.getReportsV4ReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
