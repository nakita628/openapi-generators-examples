import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTicketsTicketIdReply = os.postTicketsTicketIdReply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTicketsTicketIdTags = os.postTicketsTicketIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTicketsTicketIdTagsTagId = os.deleteTicketsTicketIdTagsTagId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTicketsTicketIdLinkedConversations =
  os.postTicketsTicketIdLinkedConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTicketsTicketIdLinkedConversationsId =
  os.deleteTicketsTicketIdLinkedConversationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTickets = os.postTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTicketsEnqueue = os.postTicketsEnqueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTicketsTicketId = os.getTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTicketsTicketId = os.putTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTicketsTicketId = os.deleteTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTicketsTicketIdChangeType = os.postTicketsTicketIdChangeType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTicketsSearch = os.postTicketsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
