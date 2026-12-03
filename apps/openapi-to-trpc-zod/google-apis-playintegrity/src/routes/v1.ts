import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DecodeIntegrityTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1PackageNameDecodeIntegrityToken: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        integrityToken: z
          .string()
          .meta({ description: 'Encoded integrity token.' })
          .exactOptional(),
      }),
    )
    .output(DecodeIntegrityTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
