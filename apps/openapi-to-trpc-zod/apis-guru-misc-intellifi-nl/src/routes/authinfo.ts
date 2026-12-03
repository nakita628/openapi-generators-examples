import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UrlSchema } from '../components'

const t = initTRPC.create()

export const authinfoRouter = t.router({
  getAuthinfo: t.procedure
    .output(
      z.object({
        api_key_id: z
          .string()
          .meta({
            description:
              'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
            examples: ['5b7d6cbd7503c445552a1664'],
          })
          .exactOptional(),
        auth_method: z
          .enum(['user_session', 'internal', 'static_api_key'])
          .meta({ description: 'What kind of authentication was used' })
          .exactOptional(),
        authenticated: z
          .boolean()
          .meta({ description: 'Whether or not you are authenticated' })
          .exactOptional(),
        permissions: z
          .object({
            mutate: z
              .boolean()
              .meta({ description: 'Whether or not this session can mutate resources' })
              .exactOptional(),
          })
          .exactOptional(),
        url: UrlSchema.exactOptional(),
        user_id: z
          .string()
          .meta({
            description:
              'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
            examples: ['5b7d6cbd7503c445552a1664'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
