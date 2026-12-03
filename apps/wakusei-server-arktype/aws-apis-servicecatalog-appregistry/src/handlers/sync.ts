import { os } from '@orpc/server'
import { type } from 'arktype'
import { SyncResourceResponseSchema } from '../components'

export const postSyncResourceTypeResource = os
  .route({
    method: 'POST',
    path: '/sync/{resourceType}/{resource}',
    description:
      "<p>Syncs the resource with current AppRegistry records.</p> <p>Specifically, the resource’s AppRegistry system tags sync with its associated application. We remove the resource's AppRegistry system tags if it does not associate with the application. The caller must have permissions to read and update the resource.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      resourceType: type("'CFN_STACK' | 'RESOURCE_TAG_VALUE'"),
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(SyncResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
