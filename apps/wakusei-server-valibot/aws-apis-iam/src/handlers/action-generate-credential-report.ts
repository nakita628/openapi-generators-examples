import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGenerateCredentialReport = os
  .route({
    method: 'GET',
    path: '/#Action=GenerateCredentialReport',
    description:
      ' Generates a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('GenerateCredentialReport'), Version: v.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGenerateCredentialReport = os
  .route({
    method: 'POST',
    path: '/#Action=GenerateCredentialReport',
    description:
      ' Generates a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('GenerateCredentialReport'), Version: v.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
