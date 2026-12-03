import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          IncludePlannedDeletion: v.intersect([
            BooleanTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
              ),
            ),
          ]),
          Filters: v.intersect([
            FiltersListTypeSchema,
            v.pipe(v.any(), v.description('The filters to apply to the list of secrets.')),
          ]),
          SortOrder: v.intersect([
            SortOrderTypeSchema,
            v.pipe(v.any(), v.description('Secrets are listed by <code>CreatedDate</code>. ')),
          ]),
        }),
      ),
    )
    .output(ListSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
