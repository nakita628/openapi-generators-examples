import { os } from '@orpc/server'
import * as v from 'valibot'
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
      AssociationId: v.string(),
      Action: v.literal('ReplaceIamInstanceProfileAssociation'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ReplaceIamInstanceProfileAssociation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
