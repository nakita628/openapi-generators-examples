import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      legalHoldId: v.string(),
      cancelDescription: v.string(),
      retainRecordInDays: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Title: v.pipe(v.string(), v.description('This is the string title of the legal hold.')),
      Description: v.pipe(
        v.string(),
        v.description('This is the string description of the legal hold.'),
      ),
      IdempotencyToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          ),
        ),
      ),
      RecoveryPointSelection: v.optional(
        v.pipe(
          v.partial(
            v.object({
              VaultNames: v.intersect([
                VaultNamesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'These are the names of the vaults in which the selected recovery points are contained.',
                  ),
                ),
              ]),
              ResourceIdentifiers: v.intersect([
                ResourceIdentifiersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'These are the resources included in the resource selection (including type of resources and vaults).',
                  ),
                ),
              ]),
              DateRange: DateRangeSchema,
            }),
          ),
          v.description(
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
          ),
        ),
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
  .input(v.object({ legalHoldId: v.string() }))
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
    v.object({
      legalHoldId: v.string(),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListRecoveryPointsByLegalHoldOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
