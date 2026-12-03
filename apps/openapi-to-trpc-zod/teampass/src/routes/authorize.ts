import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  postAuthorize: t.procedure
    .input(z.object({ login: z.string(), password: z.string(), apikey: z.string() }))
    .output(
      z.object({
        token: z.string(),
        teampass_version: z
          .string()
          .regex(/^\d+\.\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Complete TeamPass server release version returned in the response body, outside the JWT.',
            examples: ['3.2.1.2'],
          }),
        teampass_version_major: z
          .string()
          .regex(/^\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Base TeamPass server version (major.minor.patch) returned in the response body.',
            examples: ['3.2.1'],
          }),
        teampass_version_minor: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description: 'Final TeamPass release revision component returned in the response body.',
            examples: ['2'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
