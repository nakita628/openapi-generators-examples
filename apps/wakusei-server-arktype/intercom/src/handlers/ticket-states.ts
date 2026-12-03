import { os } from '@orpc/server'
import { TicketStateListSchema } from '../components'

export const getTicketStates = os
  .route({
    method: 'GET',
    path: '/ticket_states',
    tags: ['Ticket States'],
    summary: 'List all ticket states',
    description:
      'You can get a list of all ticket states for a workspace. The list includes archived ticket states; check `archived` on each one.',
    successDescription: 'successful',
  })
  .output(TicketStateListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
