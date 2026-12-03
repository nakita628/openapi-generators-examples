import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVersion: t.procedure.input(VersionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVersionVersionId: t.procedure.input(v.object({ versionId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putVersionVersionId: t.procedure
    .input(
      v.object({
        versionId: v.string(),
        version: v.pipe(v.string(), v.description('Semantic Version')),
        codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version.'))),
        from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork.')),
        is_stable: v.optional(
          v.pipe(v.boolean(), v.description('Should this be the **main** version?')),
        ),
        is_beta: v.optional(v.boolean(), true),
        is_hidden: v.optional(
          v.pipe(v.boolean(), v.description('Should this be publically accessible?')),
        ),
        is_deprecated: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Should this be deprecated? Only allowed in PUT operations.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionVersionId: t.procedure.input(v.object({ versionId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
