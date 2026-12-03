import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const miscRouter = t.router({
  getMiscRefreshExtensionSettings: t.procedure
    .output(
      z.object({
        extension_fqdn: z.string(),
        extension_key: z.string(),
        extension_url: z.string(),
        teampass_version: z
          .string()
          .regex(/^\d+\.\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Complete TeamPass server release version, refreshed independently of authentication.',
            examples: ['3.2.1.2'],
          }),
        teampass_version_major: z
          .string()
          .regex(/^\d+\.\d+\.\d+$/)
          .meta({
            description: 'Base TeamPass server version (major.minor.patch).',
            examples: ['3.2.1'],
          }),
        teampass_version_minor: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMiscRefreshExtensionSettings: t.procedure
    .output(
      z.object({
        extension_fqdn: z.string(),
        extension_key: z.string(),
        extension_url: z.string(),
        teampass_version: z
          .string()
          .regex(/^\d+\.\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Complete TeamPass server release version, refreshed independently of authentication.',
            examples: ['3.2.1.2'],
          }),
        teampass_version_major: z
          .string()
          .regex(/^\d+\.\d+\.\d+$/)
          .meta({
            description: 'Base TeamPass server version (major.minor.patch).',
            examples: ['3.2.1'],
          }),
        teampass_version_minor: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
