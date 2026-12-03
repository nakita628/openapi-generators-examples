import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAppInstanceUserResponseSchema,
  DescribeAppInstanceUserResponseSchema,
  TagSchema,
  UpdateAppInstanceUserResponseSchema,
} from '../components'

export const postAppInstanceUsers = os
  .route({
    method: 'POST',
    path: '/app-instance-users',
    description:
      'Creates a user under an Amazon Chime <code>AppInstance</code>. The request consists of a unique <code>appInstanceUserId</code> and <code>Name</code> for that user.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      AppInstanceArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The ARN of the <code>AppInstance</code> request.'),
      AppInstanceUserId: type('string')
        .and(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The user ID of the <code>AppInstance</code>.'),
      Name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe("The user's name."),
      'Metadata?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe("The request's metadata. Limited to a 1KB string in UTF-8."),
      ClientRequestToken: type('string')
        .and(/[-_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The token assigned to the user requesting an <code>AppInstance</code>.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Tags assigned to the <code>AppInstanceUser</code>.'),
    }),
  )
  .output(CreateAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppInstanceUsersAppInstanceUserArn = os
  .route({
    method: 'GET',
    path: '/app-instance-users/{appInstanceUserArn}',
    description: 'Returns the full details of an <code>AppInstanceUser</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      appInstanceUserArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    }),
  )
  .output(DescribeAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppInstanceUsersAppInstanceUserArn = os
  .route({
    method: 'PUT',
    path: '/app-instance-users/{appInstanceUserArn}',
    description:
      'Updates the details of an <code>AppInstanceUser</code>. You can update names and metadata.',
    successDescription: 'Success',
  })
  .input(
    type({
      appInstanceUserArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      Name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the <code>AppInstanceUser</code>.'),
      'Metadata?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The metadata of the <code>AppInstanceUser</code>.'),
    }),
  )
  .output(UpdateAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppInstanceUsersAppInstanceUserArn = os
  .route({
    method: 'DELETE',
    path: '/app-instance-users/{appInstanceUserArn}',
    description: 'Deletes an <code>AppInstanceUser</code>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      appInstanceUserArn: type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
