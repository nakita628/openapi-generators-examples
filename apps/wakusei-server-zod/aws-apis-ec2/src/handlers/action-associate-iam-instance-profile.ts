import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionAssociateIamInstanceProfile = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateIamInstanceProfile',
    description:
      'Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      IamInstanceProfile: z
        .object({
          Arn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
            )
            .exactOptional(),
          Name: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The name of the instance profile.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes an IAM instance profile.' }),
      InstanceId: z.string(),
      Action: z.literal('AssociateIamInstanceProfile'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateIamInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateIamInstanceProfile',
    description:
      'Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AssociateIamInstanceProfile'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
