import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      IamInstanceProfile: type({
        'Arn?': type(StringSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the instance profile.'),
        ),
        'Name?': type(StringSchema).and(
          type('unknown').describe('The name of the instance profile.'),
        ),
      }).describe('Describes an IAM instance profile.'),
      InstanceId: type('string'),
      Action: type("'AssociateIamInstanceProfile'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'AssociateIamInstanceProfile'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
