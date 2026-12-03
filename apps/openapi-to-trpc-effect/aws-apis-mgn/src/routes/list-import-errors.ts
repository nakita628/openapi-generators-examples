import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListImportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportErrorsRouter = t.router({
  postListImportErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          importID: Schema.String.check(
            Schema.isPattern(/^import-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 24, {
              expected: 'a string of 24 characters',
            }),
          ).annotate({ description: 'List import errors request import id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportErrorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
