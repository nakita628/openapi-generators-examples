import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceCredentialTypeSchema, ServiceCredentialTypesCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceCredentialTypesRouter = t.router({
  getServiceCredentialTypes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(ServiceCredentialTypesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceCredentialTypesId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceCredentialTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
