import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagServerCertificateRouter = t.router({
  getActionUntagServerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ServerCertificateName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          TagKeys: Schema.Array(TagKeyTypeSchema).check(Schema.isMaxLength(50)),
          Action: Schema.Literal('UntagServerCertificate'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagServerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UntagServerCertificate'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
