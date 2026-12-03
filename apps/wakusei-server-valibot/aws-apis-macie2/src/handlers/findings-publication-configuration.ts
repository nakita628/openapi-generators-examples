import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  GetFindingsPublicationConfigurationResponseSchema,
  PutFindingsPublicationConfigurationResponseSchema,
} from '../components'

export const getFindingsPublicationConfiguration = os
  .route({
    method: 'GET',
    path: '/findings-publication-configuration',
    description: 'Retrieves the configuration settings for publishing findings to Security Hub.',
    successDescription: 'Success',
  })
  .output(GetFindingsPublicationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFindingsPublicationConfiguration = os
  .route({
    method: 'PUT',
    path: '/findings-publication-configuration',
    description: 'Updates the configuration settings for publishing findings to Security Hub.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        clientToken: v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
        securityHubConfiguration: v.pipe(
          v.partial(
            v.object({
              publishClassificationFindings: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
                  ),
                ),
              ]),
              publishPolicyFindings: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
          ),
        ),
      }),
    ),
  )
  .output(PutFindingsPublicationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
