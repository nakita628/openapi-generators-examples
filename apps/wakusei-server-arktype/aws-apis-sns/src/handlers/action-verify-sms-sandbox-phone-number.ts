import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionVerifySMSSandboxPhoneNumber = os
  .route({
    method: 'GET',
    path: '/#Action=VerifySMSSandboxPhoneNumber',
    description:
      '<p>Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      PhoneNumber: type('string')
        .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      OneTimePassword: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
        .describe(
          'String of Origination/Destination address including phone numbers and email addresses',
        ),
      Action: type("'VerifySMSSandboxPhoneNumber'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionVerifySMSSandboxPhoneNumber = os
  .route({
    method: 'POST',
    path: '/#Action=VerifySMSSandboxPhoneNumber',
    description:
      '<p>Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'VerifySMSSandboxPhoneNumber'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
