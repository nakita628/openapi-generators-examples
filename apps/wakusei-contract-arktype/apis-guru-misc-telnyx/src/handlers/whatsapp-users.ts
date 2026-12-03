import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWhatsappUsersWhatsappUserId = os.getWhatsappUsersWhatsappUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchWhatsappUsersWhatsappUserId = os.patchWhatsappUsersWhatsappUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
