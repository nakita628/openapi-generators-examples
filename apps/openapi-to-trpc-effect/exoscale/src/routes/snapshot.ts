import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationSchema, SnapshotSchema } from '../components'

const t = initTRPC.create()

export const snapshotRouter = t.router({
  postSnapshotIdExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshot: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ snapshots: Schema.optionalKey(Schema.Array(SnapshotSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotIdPromote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Template name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Template description' }),
          ),
          'default-user': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Template default user' }),
          ),
          'ssh-key-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable SSH key-based login in the template' }),
          ),
          'password-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable password-based login in the template' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
