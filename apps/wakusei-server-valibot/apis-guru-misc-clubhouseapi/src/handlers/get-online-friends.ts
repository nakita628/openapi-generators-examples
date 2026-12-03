import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetOnlineFriends = os
  .route({
    method: 'POST',
    path: '/get_online_friends',
    summary: 'gets online friends on the app homepage.',
    successDescription: 'a list of online clubs and users.',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
