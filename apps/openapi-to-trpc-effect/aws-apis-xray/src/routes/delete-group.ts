import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGroupResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteGroupRouter = t.router({
  postDeleteGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'The case-sensitive name of the group.' }),
          ),
          GroupARN: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 400, {
                expected: 'a string of at most 400 characters',
              }),
            ).annotate({ description: 'The ARN of the group that was generated on creation.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
