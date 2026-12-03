import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTickets = os.postTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTicketsTicketIdQr = os.getTicketsTicketIdQr.handler(async ({ input }) => { throw new Error('Not implemented') })
