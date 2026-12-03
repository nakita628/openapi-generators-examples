import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnnouncements = os.getAnnouncements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnouncementsId = os.getAnnouncementsId.handler(async ({ input }) => { throw new Error('Not implemented') })
