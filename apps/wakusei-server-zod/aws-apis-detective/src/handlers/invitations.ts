import { os } from '@orpc/server'
import * as z from 'zod'
import { ListInvitationsResponseSchema } from '../components'

export const postInvitationsList = os
  .route({
    method: 'POST',
    path: '/invitations/list',
    description:
      '<p>Retrieves the list of open and accepted behavior graph invitations for the member account. This operation can only be called by an invited member account.</p> <p>Open invitations are invitations that the member account has not responded to.</p> <p>The results do not include behavior graphs for which the member account declined the invitation. The results also do not include behavior graphs that the member account resigned from or was removed from.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
