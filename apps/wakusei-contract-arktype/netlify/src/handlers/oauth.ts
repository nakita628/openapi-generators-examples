import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthTickets = os.postOauthTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthTicketsTicketId = os.getOauthTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthTicketsTicketIdExchange = os.postOauthTicketsTicketIdExchange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
