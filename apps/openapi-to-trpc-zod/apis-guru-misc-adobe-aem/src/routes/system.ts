import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BundleInfoSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  postSystemConsoleBundlesName: t.procedure
    .input(z.object({ name: z.string(), action: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleBundlesNameJson: t.procedure
    .input(z.object({ name: z.string() }))
    .output(BundleInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleConfigMgr: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler: t.procedure
    .input(
      z.object({
        post: z.boolean().exactOptional(),
        apply: z.boolean().exactOptional(),
        delete: z.boolean().exactOptional(),
        action: z.string().exactOptional(),
        $location: z.string().exactOptional(),
        path: z.array(z.string()).exactOptional(),
        'service.ranking': z.int().exactOptional(),
        idpUrl: z.string().exactOptional(),
        idpCertAlias: z.string().exactOptional(),
        idpHttpRedirect: z.boolean().exactOptional(),
        serviceProviderEntityId: z.string().exactOptional(),
        assertionConsumerServiceURL: z.string().exactOptional(),
        spPrivateKeyAlias: z.string().exactOptional(),
        keyStorePassword: z.string().exactOptional(),
        defaultRedirectUrl: z.string().exactOptional(),
        userIDAttribute: z.string().exactOptional(),
        useEncryption: z.boolean().exactOptional(),
        createUser: z.boolean().exactOptional(),
        addGroupMemberships: z.boolean().exactOptional(),
        groupMembershipAttribute: z.string().exactOptional(),
        defaultGroups: z.array(z.string()).exactOptional(),
        nameIdFormat: z.string().exactOptional(),
        synchronizeAttributes: z.array(z.string()).exactOptional(),
        handleLogout: z.boolean().exactOptional(),
        logoutUrl: z.string().exactOptional(),
        clockTolerance: z.int().exactOptional(),
        digestMethod: z.string().exactOptional(),
        signatureMethod: z.string().exactOptional(),
        userIntermediatePath: z.string().exactOptional(),
        propertylist: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: t.procedure
    .input(z.object({ action: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleStatusProductinfoJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemHealth: t.procedure
    .input(
      z.object({ tags: z.string().exactOptional(), combineTagsOr: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
