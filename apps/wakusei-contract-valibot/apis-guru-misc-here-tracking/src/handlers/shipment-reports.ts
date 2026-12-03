import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postShipmentReportsV4 = os.postShipmentReportsV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShipmentReportsV4Health = os.getShipmentReportsV4Health.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShipmentReportsV4Version = os.getShipmentReportsV4Version.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShipmentReportsV4ShipmentReportIdStatus =
  os.getShipmentReportsV4ShipmentReportIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShipmentReportsV4ShipmentReportIdSummary =
  os.getShipmentReportsV4ShipmentReportIdSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShipmentReportsV4ShipmentReportIdMetric =
  os.getShipmentReportsV4ShipmentReportIdMetric.handler(async ({ input }) => { throw new Error('Not implemented') })
