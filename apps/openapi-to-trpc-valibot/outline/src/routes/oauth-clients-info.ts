import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsInfoRouter = t.router({
  postOauthClientsInfo: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the OAuth client.'),
          ),
          clientId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
            ),
            v.metadata({ examples: ['2bquf8avrpdv31par42a'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
