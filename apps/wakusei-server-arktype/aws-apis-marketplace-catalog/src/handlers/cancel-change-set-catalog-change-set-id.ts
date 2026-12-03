import { os } from '@orpc/server'
import { type } from 'arktype'
import { CancelChangeSetResponseSchema } from '../components'

export const patchCancelChangeSetCatalogChangeSetId = os
  .route({
    method: 'PATCH',
    path: '/CancelChangeSet#catalog&changeSetId',
    description:
      'Used to cancel an open change request. Must be sent before the status of the request changes to <code>APPLYING</code>, the final stage of completing your change request. You can describe a change during the 60-day request history retention period for API calls.',
    successDescription: 'Success',
  })
  .input(
    type({
      catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      changeSetId: type('string')
        .and(/^[\w\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(CancelChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
