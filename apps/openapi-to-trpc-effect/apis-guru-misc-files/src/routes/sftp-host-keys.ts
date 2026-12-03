import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SftpHostKeyEntitySchema } from '../components'

const t = initTRPC.create()

export const sftpHostKeysRouter = t.router({
  getSftpHostKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SftpHostKeyEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSftpHostKeys: t.procedure
    .output(Schema.toStandardSchemaV1(SftpHostKeyEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSftpHostKeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(SftpHostKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSftpHostKeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSftpHostKeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(SftpHostKeyEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
