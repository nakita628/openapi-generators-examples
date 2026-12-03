import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDeleteVcenterClient = os
  .route({
    method: 'POST',
    path: '/DeleteVcenterClient',
    description: 'Deletes a given vCenter client by ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      vcenterClientID: v.pipe(
        v.pipe(v.string(), v.regex(/^vcc-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('ID of resource to be deleted.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
