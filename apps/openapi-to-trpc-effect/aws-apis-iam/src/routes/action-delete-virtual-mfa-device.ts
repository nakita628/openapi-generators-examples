import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteVirtualMFADeviceRouter = t.router({
  getActionDeleteVirtualMFADevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SerialNumber: Schema.String.check(
            Schema.isPattern(/[\w+=\/:,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 9, {
              expected: 'a string of at least 9 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          Action: Schema.Literal('DeleteVirtualMFADevice'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVirtualMFADevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteVirtualMFADevice'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
