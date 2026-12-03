import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAccountIntegrationsResponseSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  postIntegrations: t.procedure
    .input(
      z.object({
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
        'include-hidden': z.boolean().exactOptional(),
        Uri: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
      }),
    )
    .output(ListAccountIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
