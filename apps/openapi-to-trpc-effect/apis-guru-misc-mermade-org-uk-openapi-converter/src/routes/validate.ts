import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidationResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidationResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidate: t.procedure
    .output(Schema.toStandardSchemaV1(ValidationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
