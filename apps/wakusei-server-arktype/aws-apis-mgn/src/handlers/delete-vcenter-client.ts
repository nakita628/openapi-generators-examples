import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDeleteVcenterClient = os
  .route({
    method: 'POST',
    path: '/DeleteVcenterClient',
    description: 'Deletes a given vCenter client by ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      vcenterClientID: type('string')
        .and(/^vcc-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('ID of resource to be deleted.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
