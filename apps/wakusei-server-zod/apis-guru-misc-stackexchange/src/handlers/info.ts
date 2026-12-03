import { os } from '@orpc/server'
import * as z from 'zod'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    description:
      'Returns a collection of statistics about the site.\n \nData to facilitate per-site customization, discover related sites, and aggregate statistics is all returned by this method.\n \nThis data is cached very aggressively, by design. Query sparingly, ideally no more than once an hour.\n \nThis method returns an info object.\n',
  })
  .input(z.object({ site: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
