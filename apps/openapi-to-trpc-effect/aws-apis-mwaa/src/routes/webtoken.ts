import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWebLoginTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const webtokenRouter = t.router({
  postWebtokenName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWebLoginTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
