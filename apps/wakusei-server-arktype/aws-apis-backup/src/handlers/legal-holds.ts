import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CancelLegalHoldOutputSchema,
  CreateLegalHoldOutputSchema,
  DateRangeSchema,
  GetLegalHoldOutputSchema,
  ListLegalHoldsOutputSchema,
  ListRecoveryPointsByLegalHoldOutputSchema,
  ResourceIdentifiersSchema,
  TagValueSchema,
  VaultNamesSchema,
} from '../components'

export const deleteLegalHoldsLegalHoldIdCancelDescription = os
  .route({
    method: 'DELETE',
    path: '/legal-holds/{legalHoldId}#cancelDescription',
    description:
      'This action removes the specified legal hold on a recovery point. This action can only be performed by a user with sufficient permissions.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      legalHoldId: type('string'),
      cancelDescription: type('string'),
      'retainRecordInDays?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CancelLegalHoldOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHolds = os
  .route({
    method: 'GET',
    path: '/legal-holds/',
    description: 'This action returns metadata about active and previous legal holds.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListLegalHoldsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalHolds = os
  .route({
    method: 'POST',
    path: '/legal-holds/',
    description:
      'This action creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point.',
    successDescription: 'Success',
  })
  .input(
    type({
      Title: type('string').describe('This is the string title of the legal hold.'),
      Description: type('string').describe('This is the string description of the legal hold.'),
      'IdempotencyToken?': type('string').describe(
        'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      ),
      'RecoveryPointSelection?': type({
        'VaultNames?': type(VaultNamesSchema).and(
          type('unknown').describe(
            'These are the names of the vaults in which the selected recovery points are contained.',
          ),
        ),
        'ResourceIdentifiers?': type(ResourceIdentifiersSchema).and(
          type('unknown').describe(
            'These are the resources included in the resource selection (including type of resources and vaults).',
          ),
        ),
        'DateRange?': DateRangeSchema,
      }).describe(
        'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
      ),
    }),
  )
  .output(CreateLegalHoldOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHoldsLegalHoldId = os
  .route({
    method: 'GET',
    path: '/legal-holds/{legalHoldId}/',
    description:
      'This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata.',
    successDescription: 'Success',
  })
  .input(type({ legalHoldId: type('string') }))
  .output(GetLegalHoldOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHoldsLegalHoldIdRecoveryPoints = os
  .route({
    method: 'GET',
    path: '/legal-holds/{legalHoldId}/recovery-points',
    description:
      'This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold.',
    successDescription: 'Success',
  })
  .input(
    type({
      legalHoldId: type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListRecoveryPointsByLegalHoldOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
