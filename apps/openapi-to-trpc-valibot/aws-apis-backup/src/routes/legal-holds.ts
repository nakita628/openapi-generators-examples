import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const legalHoldsRouter = t.router({
  deleteLegalHoldsLegalHoldIdCancelDescription: t.procedure
    .input(
      v.object({
        legalHoldId: v.string(),
        cancelDescription: v.string(),
        retainRecordInDays: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CancelLegalHoldOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHolds: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListLegalHoldsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHolds: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldsLegalHoldId: t.procedure
    .input(v.object({ legalHoldId: v.string() }))
    .output(GetLegalHoldOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldsLegalHoldIdRecoveryPoints: t.procedure
    .input(
      v.object({
        legalHoldId: v.string(),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRecoveryPointsByLegalHoldOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
