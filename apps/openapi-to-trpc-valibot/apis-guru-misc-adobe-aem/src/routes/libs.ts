import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TruststoreInfoSchema } from '../components'

const t = initTRPC.create()

export const libsRouter = t.router({
  getLibsGraniteCoreContentLoginHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsGraniteSecurityPostAuthorizables: t.procedure
    .input(
      v.object({
        authorizableId: v.string(),
        intermediatePath: v.string(),
        createUser: v.optional(v.string()),
        createGroup: v.optional(v.string()),
        'rep:password': v.optional(v.string()),
        'profile/givenName': v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostSslSetupHtml: t.procedure
    .input(
      v.object({
        keystorePassword: v.string(),
        keystorePasswordConfirm: v.string(),
        truststorePassword: v.string(),
        truststorePasswordConfirm: v.string(),
        httpsHostname: v.string(),
        httpsPort: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostTruststore: t.procedure
    .input(
      v.partial(
        v.object({
          ':operation': v.string(),
          newPassword: v.string(),
          rePassword: v.string(),
          keyStoreType: v.string(),
          removeAlias: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibsGraniteSecurityTruststoreJson: t.procedure.output(TruststoreInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsReplicationTreeactivationHtml: t.procedure
    .input(
      v.object({
        ignoredeactivated: v.boolean(),
        onlymodified: v.boolean(),
        path: v.string(),
        cmd: v.optional(v.string(), 'activate'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
