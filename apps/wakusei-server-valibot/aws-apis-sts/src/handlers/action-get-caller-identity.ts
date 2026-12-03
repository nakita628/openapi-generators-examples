import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetCallerIdentity = os
  .route({
    method: 'GET',
    path: '/#Action=GetCallerIdentity',
    description:
      '<p>Returns details about the IAM user or role whose credentials are used to call the operation.</p> <note> <p>No permissions are required to perform this operation. If an administrator attaches a policy to your identity that explicitly denies access to the <code>sts:GetCallerIdentity</code> action, you can still perform this operation. Permissions are not required because the same information is returned when access is denied. To view an example response, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_general.html#troubleshoot_general_access-denied-delete-mfa">I Am Not Authorized to Perform: iam:DeleteVirtualMFADevice</a> in the <i>IAM User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetCallerIdentity'), Version: v.literal('2011-06-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetCallerIdentity = os
  .route({
    method: 'POST',
    path: '/#Action=GetCallerIdentity',
    description:
      '<p>Returns details about the IAM user or role whose credentials are used to call the operation.</p> <note> <p>No permissions are required to perform this operation. If an administrator attaches a policy to your identity that explicitly denies access to the <code>sts:GetCallerIdentity</code> action, you can still perform this operation. Permissions are not required because the same information is returned when access is denied. To view an example response, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_general.html#troubleshoot_general_access-denied-delete-mfa">I Am Not Authorized to Perform: iam:DeleteVirtualMFADevice</a> in the <i>IAM User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetCallerIdentity'), Version: v.literal('2011-06-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
