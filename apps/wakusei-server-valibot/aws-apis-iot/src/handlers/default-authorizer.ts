import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClearDefaultAuthorizerResponseSchema,
  DescribeDefaultAuthorizerResponseSchema,
  SetDefaultAuthorizerResponseSchema,
} from '../components'

export const getDefaultAuthorizer = os
  .route({
    method: 'GET',
    path: '/default-authorizer',
    description:
      '<p>Describes the default authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDefaultAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .output(DescribeDefaultAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDefaultAuthorizer = os
  .route({
    method: 'POST',
    path: '/default-authorizer',
    description:
      '<p>Sets the default authorizer. This will be used if a websocket connection is made without specifying an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetDefaultAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      authorizerName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The authorizer name.'),
      ),
    }),
  )
  .output(SetDefaultAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDefaultAuthorizer = os
  .route({
    method: 'DELETE',
    path: '/default-authorizer',
    description:
      '<p>Clears the default authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ClearDefaultAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .output(ClearDefaultAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
