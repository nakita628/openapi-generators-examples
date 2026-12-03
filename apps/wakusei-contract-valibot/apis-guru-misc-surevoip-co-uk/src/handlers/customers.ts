import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomers = os.getCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersAccount = os.getCustomersAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersAccountAnnouncements = os.getCustomersAccountAnnouncements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersAccountAnnouncementsAnnouncementId =
  os.getCustomersAccountAnnouncementsAnnouncementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomersAccountAnnouncementsAnnouncementId =
  os.deleteCustomersAccountAnnouncementsAnnouncementId.handler(async ({ input }) => { throw new Error('Not implemented') })
