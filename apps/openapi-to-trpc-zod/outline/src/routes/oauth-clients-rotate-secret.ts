import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsRotateSecretRouter = t.router({
  postOauthClientsRotateSecret: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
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
