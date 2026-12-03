import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      IamInstanceProfile: v.pipe(
        v.partial(
          v.object({
            Arn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The Amazon Resource Name (ARN) of the instance profile.'),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The name of the instance profile.')),
            ]),
          }),
        ),
        v.description('Describes an IAM instance profile.'),
      ),
      InstanceId: v.string(),
      Action: v.literal('AssociateIamInstanceProfile'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('AssociateIamInstanceProfile'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
