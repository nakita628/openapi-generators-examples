import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/[\s\S]*/),
        v.minCodePoints(0),
        v.maxCodePoints(1500),
      ),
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
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/[\s\S]*/),
        v.minCodePoints(0),
        v.maxCodePoints(1500),
      ),
      PolicyDocument: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
        v.description('The JSON resource policy document.'),
      ),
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
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/[\s\S]*/),
        v.minCodePoints(0),
        v.maxCodePoints(1500),
      ),
    }),
  )
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
