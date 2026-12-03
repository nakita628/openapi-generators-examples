import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientIDTypeSchema, TagSchema, ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOpenIDConnectProviderRouter = t.router({
  getActionCreateOpenIDConnectProvider: t.procedure
    .input(
      z.object({
        Url: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
          }),
        ClientIDList: z.array(ClientIDTypeSchema).exactOptional(),
        ThumbprintList: z
          .array(ThumbprintTypeSchema)
          .meta({
            description: 'Contains a list of thumbprints of identity provider server certificates.',
          }),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        Action: z.literal('CreateOpenIDConnectProvider'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOpenIDConnectProvider: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateOpenIDConnectProvider'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
