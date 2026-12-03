import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetRevealConfigurationResponseSchema,
  RevealStatusSchema,
  StringMin1Max2048Schema,
  UpdateRevealConfigurationResponseSchema,
} from '../components'

export const getRevealConfiguration = os
  .route({
    method: 'GET',
    path: '/reveal-configuration',
    description:
      'Retrieves the status and configuration settings for retrieving occurrences of sensitive data reported by findings.',
    successDescription: 'Success',
  })
  .output(GetRevealConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRevealConfiguration = os
  .route({
    method: 'PUT',
    path: '/reveal-configuration',
    description:
      'Updates the status and configuration settings for retrieving occurrences of sensitive data reported by findings.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      configuration: z
        .object({
          kmsKeyId: z
            .intersection(
              StringMin1Max2048Schema,
              z
                .any()
                .meta({
                  description:
                    "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
                }),
            )
            .exactOptional(),
          status: z
            .intersection(
              RevealStatusSchema,
              z
                .any()
                .meta({
                  description:
                    'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
        }),
    }),
  )
  .output(UpdateRevealConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
