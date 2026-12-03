import { os } from '@orpc/server'
import * as z from 'zod'
import { ListGraphsResponseSchema } from '../components'

export const postGraphsList = os
  .route({
    method: 'POST',
    path: '/graphs/list',
    description:
      '<p>Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account.</p> <p>Because an account can currently only be the administrator of one behavior graph within a Region, the results always contain a single behavior graph.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListGraphsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
