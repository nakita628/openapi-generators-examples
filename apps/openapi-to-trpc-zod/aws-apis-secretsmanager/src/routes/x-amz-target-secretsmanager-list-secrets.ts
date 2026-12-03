import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanTypeSchema,
  FiltersListTypeSchema,
  ListSecretsResponseSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerListSecretsRouter = t.router({
  postXAmzTargetSecretsmanagerListSecrets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IncludePlannedDeletion: z
          .intersection(
            BooleanTypeSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            FiltersListTypeSchema,
            z.any().meta({ description: 'The filters to apply to the list of secrets.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z.any().meta({ description: 'Secrets are listed by <code>CreatedDate</code>. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
