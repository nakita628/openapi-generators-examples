import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSupportedResourceTypesOutputSchema } from '../components'

const t = initTRPC.create()

export const supportedResourceTypesRouter = t.router({
  getSupportedResourceTypes: t.procedure
    .output(Schema.toStandardSchemaV1(GetSupportedResourceTypesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
