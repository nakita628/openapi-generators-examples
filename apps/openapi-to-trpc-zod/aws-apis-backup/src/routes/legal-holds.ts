import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        legalHoldId: z.string(),
        cancelDescription: z.string(),
        retainRecordInDays: z.int().exactOptional(),
      }),
    )
    .output(CancelLegalHoldOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHolds: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLegalHoldsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHolds: t.procedure
    .input(
      z.object({
        Title: z.string().meta({ description: 'This is the string title of the legal hold.' }),
        Description: z
          .string()
          .meta({ description: 'This is the string description of the legal hold.' }),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
        RecoveryPointSelection: z
          .object({
            VaultNames: z
              .intersection(
                VaultNamesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'These are the names of the vaults in which the selected recovery points are contained.',
                  }),
              )
              .exactOptional(),
            ResourceIdentifiers: z
              .intersection(
                ResourceIdentifiersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'These are the resources included in the resource selection (including type of resources and vaults).',
                  }),
              )
              .exactOptional(),
            DateRange: DateRangeSchema.exactOptional(),
          })
          .meta({
            description:
              'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateLegalHoldOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldsLegalHoldId: t.procedure
    .input(z.object({ legalHoldId: z.string() }))
    .output(GetLegalHoldOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldsLegalHoldIdRecoveryPoints: t.procedure
    .input(
      z.object({
        legalHoldId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecoveryPointsByLegalHoldOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
