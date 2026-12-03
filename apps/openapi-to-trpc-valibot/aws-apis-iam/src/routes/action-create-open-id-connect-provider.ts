import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClientIDTypeSchema, TagSchema, ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOpenIDConnectProviderRouter = t.router({
  getActionCreateOpenIDConnectProvider: t.procedure
    .input(
      v.object({
        Url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
          ),
        ),
        ClientIDList: v.optional(v.array(ClientIDTypeSchema)),
        ThumbprintList: v.pipe(
          v.array(ThumbprintTypeSchema),
          v.description('Contains a list of thumbprints of identity provider server certificates.'),
        ),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        Action: v.literal('CreateOpenIDConnectProvider'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOpenIDConnectProvider: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateOpenIDConnectProvider'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
