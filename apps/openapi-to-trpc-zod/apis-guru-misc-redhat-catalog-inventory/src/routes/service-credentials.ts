import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceCredentialSchema, ServiceCredentialsCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceCredentialsRouter = t.router({
  getServiceCredentials: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(ServiceCredentialsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceCredentialsId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
