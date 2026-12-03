import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetGlobalSettingsResponseSchema,
  GetPhoneNumberSettingsResponseSchema,
  StringSchema,
} from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    description:
      "Retrieves global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings.",
    successDescription: 'Success',
  })
  .output(GetGlobalSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettings = os
  .route({
    method: 'PUT',
    path: '/settings',
    description:
      "Updates global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'BusinessCalling?': type({
        'CdrBucket?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon S3 bucket designated for call detail record storage.',
          ),
        ),
      }).describe(
        "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
      ),
      'VoiceConnector?': type({
        'CdrBucket?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon S3 bucket designated for call detail record storage.',
          ),
        ),
      }).describe(
        'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPhoneNumber = os
  .route({
    method: 'GET',
    path: '/settings/phone-number',
    description:
      "Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name.",
    successDescription: 'Success',
  })
  .output(GetPhoneNumberSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsPhoneNumber = os
  .route({
    method: 'PUT',
    path: '/settings/phone-number',
    description:
      "Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      CallingName: type('string')
        .and(/^$|^[a-zA-Z0-9 ]{2,15}$/)
        .describe('The default outbound calling name for the account.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
