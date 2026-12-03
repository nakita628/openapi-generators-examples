import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionReplaceIamInstanceProfileAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceIamInstanceProfileAssociation',
    description:
      "<p>Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>",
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
      AssociationId: type('string'),
      Action: type("'ReplaceIamInstanceProfileAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceIamInstanceProfileAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceIamInstanceProfileAssociation',
    description:
      "<p>Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>",
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'ReplaceIamInstanceProfileAssociation'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
