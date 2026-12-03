import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTokensRequestSchema, ListTokensResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListTokensRouter = t.router({
  postXAmzTargetAWSLicenseManagerListTokens: t.procedure
    .input(Schema.toStandardSchemaV1(ListTokensRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTokensResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
