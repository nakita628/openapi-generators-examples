import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Report = os.getV1Report.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Report = os.postV1Report.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReportId = os.getV1ReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReportId = os.putV1ReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReportId = os.deleteV1ReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Slo = os.getV1Slo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Slo = os.postV1Slo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SloId = os.getV1SloId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SloId = os.putV1SloId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SloId = os.deleteV1SloId.handler(async ({ input }) => { throw new Error('Not implemented') })
