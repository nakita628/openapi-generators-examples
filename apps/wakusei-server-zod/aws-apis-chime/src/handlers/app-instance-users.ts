import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AppInstanceArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .meta({ description: 'The ARN of the <code>AppInstance</code> request.' }),
      AppInstanceUserId: z
        .string()
        .regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
        .min(1)
        .max(64)
        .meta({ description: 'The user ID of the <code>AppInstance</code>.' }),
      Name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(100)
        .meta({ description: "The user's name." }),
      Metadata: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(1024)
        .meta({ description: "The request's metadata. Limited to a 1KB string in UTF-8." })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(2)
        .max(64)
        .meta({
          description: 'The token assigned to the user requesting an <code>AppInstance</code>.',
        }),
      Tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Tags assigned to the <code>AppInstanceUser</code>.' })
        .exactOptional(),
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
    z.object({
      appInstanceUserArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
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
    z.object({
      appInstanceUserArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      Name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(100)
        .meta({ description: 'The name of the <code>AppInstanceUser</code>.' }),
      Metadata: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(1024)
        .meta({ description: 'The metadata of the <code>AppInstanceUser</code>.' })
        .exactOptional(),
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
    z.object({
      appInstanceUserArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
