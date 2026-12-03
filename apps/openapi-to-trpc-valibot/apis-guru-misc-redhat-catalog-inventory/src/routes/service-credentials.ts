import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServiceCredentialSchema, ServiceCredentialsCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceCredentialsRouter = t.router({
  getServiceCredentials: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(ServiceCredentialsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceCredentialsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(ServiceCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
