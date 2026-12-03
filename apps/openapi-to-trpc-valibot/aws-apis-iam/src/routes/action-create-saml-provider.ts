import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSAMLProviderRouter = t.router({
  getActionCreateSAMLProvider: t.procedure
    .input(
      v.object({
        SAMLMetadataDocument: v.pipe(v.string(), v.minCodePoints(1000), v.maxCodePoints(10000000)),
        Name: v.pipe(v.string(), v.regex(/[\w._-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        Action: v.literal('CreateSAMLProvider'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSAMLProvider: t.procedure
    .input(v.object({ Action: v.literal('CreateSAMLProvider'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
