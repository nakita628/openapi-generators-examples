import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetClassificationScopeResponseSchema,
  ListClassificationScopesResponseSchema,
  S3ClassificationScopeExclusionUpdateSchema,
  UpdateClassificationScopeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationScopesRouter = t.router({
  getClassificationScopesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetClassificationScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClassificationScopesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        s3: z
          .object({
            excludes: z
              .intersection(
                S3ClassificationScopeExclusionUpdateSchema,
                z
                  .any()
                  .meta({
                    description: 'The names of the S3 buckets to add or remove from the list.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateClassificationScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationScopes: t.procedure
    .input(z.object({ name: z.string().exactOptional(), nextToken: z.string().exactOptional() }))
    .output(ListClassificationScopesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
