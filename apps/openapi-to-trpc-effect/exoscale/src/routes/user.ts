import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IamRoleSchema, OperationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  putUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User Email' }),
          role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
