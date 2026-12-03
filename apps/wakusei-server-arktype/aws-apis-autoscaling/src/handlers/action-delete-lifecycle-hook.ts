import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLifecycleHook = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLifecycleHook',
    description:
      '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      LifecycleHookName: type('string')
        .and(/[A-Za-z0-9\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'DeleteLifecycleHook'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLifecycleHook = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLifecycleHook',
    description:
      '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteLifecycleHook'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
