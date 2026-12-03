import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListExportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportErrorsRouter = t.router({
  postListExportErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          exportID: Schema.String.check(
            Schema.isPattern(/^export-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 24, {
              expected: 'a string of 24 characters',
            }),
          ).annotate({ description: 'List export errors request export id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExportErrorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
