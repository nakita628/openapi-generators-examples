import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateSMSSandboxPhoneNumber = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSMSSandboxPhoneNumber',
    description:
      '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PhoneNumber: z
        .string()
        .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
        .max(20),
      LanguageCode: z
        .enum([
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
        ])
        .meta({ description: 'Supported language code for sending OTP message' })
        .exactOptional(),
      Action: z.literal('CreateSMSSandboxPhoneNumber'),
      Version: z.literal('2010-03-31'),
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
    z.object({
      Action: z.literal('CreateSMSSandboxPhoneNumber'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
