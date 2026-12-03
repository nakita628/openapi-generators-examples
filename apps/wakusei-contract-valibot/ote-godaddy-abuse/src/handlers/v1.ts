import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1AbuseTickets = os.getV1AbuseTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AbuseTickets = os.postV1AbuseTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AbuseTicketsTicketId = os.getV1AbuseTicketsTicketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
