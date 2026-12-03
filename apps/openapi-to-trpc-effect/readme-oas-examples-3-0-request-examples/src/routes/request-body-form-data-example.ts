import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const requestBodyFormDataExampleRouter = t.router({
  postRequestBodyFormDataExample: t.procedure
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
