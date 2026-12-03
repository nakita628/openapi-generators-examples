import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  postSso: t.procedure
    .input(
      z.object({
        domain: z
          .hostname()
          .meta({ description: 'Email address domain used to identify the SSO provider.' })
          .exactOptional(),
        provider_id: z
          .uuid()
          .meta({ examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] })
          .exactOptional(),
        redirect_to: z.url().exactOptional(),
        skip_http_redirect: z
          .boolean()
          .meta({
            description:
              'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
          })
          .exactOptional(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.object({ url: z.url().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
