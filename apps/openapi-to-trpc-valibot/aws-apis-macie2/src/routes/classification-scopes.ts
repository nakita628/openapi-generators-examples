import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetClassificationScopeResponseSchema,
  ListClassificationScopesResponseSchema,
  S3ClassificationScopeExclusionUpdateSchema,
  UpdateClassificationScopeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationScopesRouter = t.router({
  getClassificationScopesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetClassificationScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClassificationScopesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        s3: v.optional(
          v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  S3ClassificationScopeExclusionUpdateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The names of the S3 buckets to add or remove from the list.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateClassificationScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationScopes: t.procedure
    .input(v.partial(v.object({ name: v.string(), nextToken: v.string() })))
    .output(ListClassificationScopesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
