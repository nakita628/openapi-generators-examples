import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGraphsResponseSchema } from '../components'

export const postGraphsList = os
  .route({
    method: 'POST',
    path: '/graphs/list',
    description:
      '<p>Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account.</p> <p>Because an account can currently only be the administrator of one behavior graph within a Region, the results always contain a single behavior graph.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListGraphsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
