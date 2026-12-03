import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVersion: t.procedure.input(VersionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVersionVersionId: t.procedure.input(z.object({ versionId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putVersionVersionId: t.procedure
    .input(
      z.object({
        versionId: z.string(),
        version: z.string().meta({ description: 'Semantic Version' }),
        codename: z.string().meta({ description: 'Dubbed name of version.' }).exactOptional(),
        from: z.string().meta({ description: 'Semantic Version to use as the base fork.' }),
        is_stable: z
          .boolean()
          .meta({ description: 'Should this be the **main** version?' })
          .exactOptional(),
        is_beta: z.boolean().default(true).exactOptional(),
        is_hidden: z
          .boolean()
          .meta({ description: 'Should this be publically accessible?' })
          .exactOptional(),
        is_deprecated: z
          .boolean()
          .meta({ description: 'Should this be deprecated? Only allowed in PUT operations.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionVersionId: t.procedure.input(z.object({ versionId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
