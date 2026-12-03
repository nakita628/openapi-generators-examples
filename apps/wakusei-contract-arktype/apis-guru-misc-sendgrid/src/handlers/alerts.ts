import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlerts = os.getAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlerts = os.postAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsAlertId = os.getAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAlertsAlertId = os.deleteAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAlertsAlertId = os.patchAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
