import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSessionSchema } from '../components'

const t = initTRPC.create()

export const associationsessionsRouter = t.router({
  getAssociationsessionsStart: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        productCode: v.array(v.picklist(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
        websiteUrl: v.string(),
        callbackUrl: v.optional(v.string()),
        userLocale: v.optional(v.string()),
        websiteLocale: v.optional(v.string()),
      }),
    )
    .output(AssociationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsessionsVerify: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        token: v.string(),
      }),
    )
    .output(AssociationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
