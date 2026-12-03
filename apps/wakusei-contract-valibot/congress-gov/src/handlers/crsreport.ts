import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrsreport = os.getCrsreport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrsreportReportNumber = os.getCrsreportReportNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
