import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeleteResourcePolicyResponseSchema,
  GetResourcePolicyResponseSchema,
  PutResourcePolicyResponseSchema,
} from '../components'

export const getResourcePolicyResourceArn = os
  .route({
    method: 'GET',
    path: '/resource-policy/{resourceArn}',
    description: 'Returns information about a resource policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
    }),
  )
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcePolicyResourceArn = os
  .route({
    method: 'POST',
    path: '/resource-policy/{resourceArn}',
    description: 'Creates or updates a resource policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
      PolicyDocument: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
        )
        .describe('The JSON resource policy document.'),
    }),
  )
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResourcePolicyResourceArn = os
  .route({
    method: 'DELETE',
    path: '/resource-policy/{resourceArn}',
    description:
      'Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
    }),
  )
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
