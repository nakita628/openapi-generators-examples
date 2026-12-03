import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeChangeSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeChangeSetCatalogChangeSetIdRouter = t.router({
  getDescribeChangeSetCatalogChangeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          changeSetId: Schema.String.check(
            Schema.isPattern(/^[\w\-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChangeSetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
