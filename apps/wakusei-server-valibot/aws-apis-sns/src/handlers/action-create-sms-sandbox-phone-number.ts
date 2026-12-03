import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateSMSSandboxPhoneNumber = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSMSSandboxPhoneNumber',
    description:
      '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
      LanguageCode: v.optional(
        v.pipe(
          v.picklist([
            'en-US',
            'en-GB',
            'es-419',
            'es-ES',
            'de-DE',
            'fr-CA',
            'fr-FR',
            'it-IT',
            'ja-JP',
            'pt-BR',
            'kr-KR',
            'zh-CN',
            'zh-TW',
          ]),
          v.description('Supported language code for sending OTP message'),
        ),
      ),
      Action: v.literal('CreateSMSSandboxPhoneNumber'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateSMSSandboxPhoneNumber = os
  .route({
    method: 'POST',
    path: '/#Action=CreateSMSSandboxPhoneNumber',
    description:
      '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateSMSSandboxPhoneNumber'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
