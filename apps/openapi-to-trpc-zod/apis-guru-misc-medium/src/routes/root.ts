import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      z.object({
        developer: z
          .string()
          .meta({ description: "Full name of the API's developer", examples: ['Nishu Jain'] })
          .exactOptional(),
        documentation: z
          .string()
          .meta({
            description: "Link to the Medium API's documentation",
            examples: ['https://docs.mediumapi.com'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email ID of the developer', examples: ['nishu@mediumapi.com'] })
          .exactOptional(),
        linkedin: z
          .string()
          .meta({
            description: 'LinkedIn Page URL',
            examples: ['https://www.linkedin.com/company/medium-api'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Full name of the API', examples: ['Medium API'] })
          .exactOptional(),
        twitter: z
          .string()
          .meta({
            description: 'Twitter Profile URL',
            examples: ['https://twitter.com/medium_api'],
          })
          .exactOptional(),
        website: z
          .string()
          .meta({
            description: "Link to the Medium API's website",
            examples: ['https://mediumapi.com'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
