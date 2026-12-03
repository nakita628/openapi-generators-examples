import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAchPrenotifications = os.getAchPrenotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAchPrenotifications = os.postAchPrenotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAchPrenotificationsAchPrenotificationId =
  os.getAchPrenotificationsAchPrenotificationId.handler(async ({ input }) => { throw new Error('Not implemented') })
