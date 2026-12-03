import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRobotApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRobotApplicationRouter = t.router({
  postDeleteRobotApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({
            description: 'The Amazon Resource Name (ARN) of the the robot application.',
          }),
          applicationVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(\$LATEST)|[0-9]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The version of the robot application to delete.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteRobotApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
