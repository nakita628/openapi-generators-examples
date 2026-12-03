import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AppInstanceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
        v.description('The ARN of the <code>AppInstance</code> request.'),
      ),
      AppInstanceUserId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The user ID of the <code>AppInstance</code>.'),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description("The user's name."),
      ),
      Metadata: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description("The request's metadata. Limited to a 1KB string in UTF-8."),
        ),
      ),
      ClientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
        v.description('The token assigned to the user requesting an <code>AppInstance</code>.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('Tags assigned to the <code>AppInstanceUser</code>.'),
        ),
      ),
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
    v.object({
      appInstanceUserArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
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
    v.object({
      appInstanceUserArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('The name of the <code>AppInstanceUser</code>.'),
      ),
      Metadata: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('The metadata of the <code>AppInstanceUser</code>.'),
        ),
      ),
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
    v.object({
      appInstanceUserArn: v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
