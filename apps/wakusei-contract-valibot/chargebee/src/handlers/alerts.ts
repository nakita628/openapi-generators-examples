import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlertsAlertId = os.getAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAlertId = os.postAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAlertIdDelete = os.postAlertsAlertIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlerts = os.getAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlerts = os.postAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsAlertIdAlertStatuses = os.getAlertsAlertIdAlertStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
