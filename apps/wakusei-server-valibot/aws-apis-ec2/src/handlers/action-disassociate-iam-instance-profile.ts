import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateIamInstanceProfile = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateIamInstanceProfile',
    description:
      '<p>Disassociates an IAM instance profile from a running or stopped instance.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AssociationId: v.string(),
      Action: v.literal('DisassociateIamInstanceProfile'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateIamInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateIamInstanceProfile',
    description:
      '<p>Disassociates an IAM instance profile from a running or stopped instance.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DisassociateIamInstanceProfile'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
