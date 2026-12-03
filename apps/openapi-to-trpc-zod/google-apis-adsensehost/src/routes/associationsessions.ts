import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSessionSchema } from '../components'

const t = initTRPC.create()

export const associationsessionsRouter = t.router({
  getAssociationsessionsStart: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        productCode: z.array(z.enum(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
        websiteUrl: z.string(),
        callbackUrl: z.string().exactOptional(),
        userLocale: z.string().exactOptional(),
        websiteLocale: z.string().exactOptional(),
      }),
    )
    .output(AssociationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsessionsVerify: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        token: z.string(),
      }),
    )
    .output(AssociationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
