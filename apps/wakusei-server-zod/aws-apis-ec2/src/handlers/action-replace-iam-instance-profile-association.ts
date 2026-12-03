import { os } from '@orpc/server'
import * as z from 'zod'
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
      AssociationId: z.string(),
      Action: z.literal('ReplaceIamInstanceProfileAssociation'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ReplaceIamInstanceProfileAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
