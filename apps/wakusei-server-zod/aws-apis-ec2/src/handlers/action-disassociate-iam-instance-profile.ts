import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateIamInstanceProfile = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateIamInstanceProfile',
    description:
      '<p>Disassociates an IAM instance profile from a running or stopped instance.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationId: z.string(),
      Action: z.literal('DisassociateIamInstanceProfile'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisassociateIamInstanceProfile'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
