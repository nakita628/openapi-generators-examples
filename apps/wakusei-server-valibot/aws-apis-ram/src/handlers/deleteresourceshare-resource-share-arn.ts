import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteResourceShareResponseSchema } from '../components'

export const deleteDeleteresourceshareResourceShareArn = os
  .route({
    method: 'DELETE',
    path: '/deleteresourceshare#resourceShareArn',
    description:
      "<p>Deletes the specified resource share.</p> <important> <p>This doesn't delete any of the resources that were associated with the resource share; it only stops the sharing of those resources through this resource share.</p> </important>",
    successDescription: 'Success',
  })
  .input(v.object({ resourceShareArn: v.string(), clientToken: v.optional(v.string()) }))
  .output(DeleteResourceShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
