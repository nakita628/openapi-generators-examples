import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TruststoreInfoSchema } from '../components'

const t = initTRPC.create()

export const libsRouter = t.router({
  getLibsGraniteCoreContentLoginHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsGraniteSecurityPostAuthorizables: t.procedure
    .input(
      z.object({
        authorizableId: z.string(),
        intermediatePath: z.string(),
        createUser: z.string().exactOptional(),
        createGroup: z.string().exactOptional(),
        'rep:password': z.string().exactOptional(),
        'profile/givenName': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostSslSetupHtml: t.procedure
    .input(
      z.object({
        keystorePassword: z.string(),
        keystorePasswordConfirm: z.string(),
        truststorePassword: z.string(),
        truststorePasswordConfirm: z.string(),
        httpsHostname: z.string(),
        httpsPort: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostTruststore: t.procedure
    .input(
      z.object({
        ':operation': z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyStoreType: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibsGraniteSecurityTruststoreJson: t.procedure.output(TruststoreInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsReplicationTreeactivationHtml: t.procedure
    .input(
      z.object({
        ignoredeactivated: z.boolean(),
        onlymodified: z.boolean(),
        path: z.string(),
        cmd: z.string().default('activate'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
