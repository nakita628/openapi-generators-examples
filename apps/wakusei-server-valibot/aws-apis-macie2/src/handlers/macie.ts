import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DisableMacieResponseSchema,
  EnableMacieResponseSchema,
  GetMacieSessionResponseSchema,
  UpdateMacieSessionResponseSchema,
  UpdateMemberSessionResponseSchema,
} from '../components'

export const getMacie = os
  .route({
    method: 'GET',
    path: '/macie',
    description: 'Retrieves the status and configuration settings for an Amazon Macie account.',
    successDescription: 'Success',
  })
  .output(GetMacieSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMacie = os
  .route({
    method: 'POST',
    path: '/macie',
    description:
      'Enables Amazon Macie and specifies the configuration settings for a Macie account.',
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
        findingPublishingFrequency: v.pipe(
          v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
          v.description(
            'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
          ),
        ),
        status: v.pipe(
          v.picklist(['PAUSED', 'ENABLED']),
          v.description('The status of an Amazon Macie account. Valid values are:'),
        ),
      }),
    ),
  )
  .output(EnableMacieResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMacie = os
  .route({
    method: 'DELETE',
    path: '/macie',
    description:
      'Disables Amazon Macie and deletes all settings and resources for a Macie account.',
    successDescription: 'Success',
  })
  .output(DisableMacieResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMacie = os
  .route({
    method: 'PATCH',
    path: '/macie',
    description:
      'Suspends or re-enables Amazon Macie, or updates the configuration settings for a Macie account.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        findingPublishingFrequency: v.pipe(
          v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
          v.description(
            'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
          ),
        ),
        status: v.pipe(
          v.picklist(['PAUSED', 'ENABLED']),
          v.description('The status of an Amazon Macie account. Valid values are:'),
        ),
      }),
    ),
  )
  .output(UpdateMacieSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMacieMembersId = os
  .route({
    method: 'PATCH',
    path: '/macie/members/{id}',
    description:
      'Enables an Amazon Macie administrator to suspend or re-enable Macie for a member account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      status: v.pipe(
        v.picklist(['PAUSED', 'ENABLED']),
        v.description('The status of an Amazon Macie account. Valid values are:'),
      ),
    }),
  )
  .output(UpdateMemberSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
