import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1VerificationResult: oc
    .route({
      method: 'GET',
      path: '/v1/verification/result',
      description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
      successDescription: 'Get verification response',
    })
    .input(
      v.object({
        tran_id: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        otp: v.string(),
      }),
    ),
  postV1VerificationSend: oc
    .route({
      method: 'POST',
      path: '/v1/verification/send',
      description:
        'Send an SMS with verification code and a custom message for authentication purpose.',
      successDescription: 'send verification response',
    })
    .input(
      v.object({
        country_code: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        tel: v.string(),
        key: v.string(),
        mesg: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
}
