import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreditResponseSchema } from '../components'

const t = initTRPC.create()

export const creditRouter = t.router({
  getCredit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keyid: Schema.String, credit: Schema.Literals(['1', '2']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
