import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsInfoRouter = t.router({
  postOauthClientsInfo: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .meta({ description: 'Unique identifier for the OAuth client.' })
          .exactOptional(),
        clientId: z
          .string()
          .max(1024)
          .meta({
            description:
              "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
            examples: ['2bquf8avrpdv31par42a'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: OAuthClientSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
