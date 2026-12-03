import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BundleInfoSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  postSystemConsoleBundlesName: t.procedure
    .input(v.object({ name: v.string(), action: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleBundlesNameJson: t.procedure
    .input(v.object({ name: v.string() }))
    .output(BundleInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleConfigMgr: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler: t.procedure
    .input(
      v.partial(
        v.object({
          post: v.boolean(),
          apply: v.boolean(),
          delete: v.boolean(),
          action: v.string(),
          $location: v.string(),
          path: v.array(v.string()),
          'service.ranking': v.pipe(v.number(), v.integer()),
          idpUrl: v.string(),
          idpCertAlias: v.string(),
          idpHttpRedirect: v.boolean(),
          serviceProviderEntityId: v.string(),
          assertionConsumerServiceURL: v.string(),
          spPrivateKeyAlias: v.string(),
          keyStorePassword: v.string(),
          defaultRedirectUrl: v.string(),
          userIDAttribute: v.string(),
          useEncryption: v.boolean(),
          createUser: v.boolean(),
          addGroupMemberships: v.boolean(),
          groupMembershipAttribute: v.string(),
          defaultGroups: v.array(v.string()),
          nameIdFormat: v.string(),
          synchronizeAttributes: v.array(v.string()),
          handleLogout: v.boolean(),
          logoutUrl: v.string(),
          clockTolerance: v.pipe(v.number(), v.integer()),
          digestMethod: v.string(),
          signatureMethod: v.string(),
          userIntermediatePath: v.string(),
          propertylist: v.array(v.string()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: t.procedure
    .input(v.object({ action: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleStatusProductinfoJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemHealth: t.procedure
    .input(v.partial(v.object({ tags: v.string(), combineTagsOr: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
