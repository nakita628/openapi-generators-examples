import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisassociateEnclaveCertificateIamRoleRouter = t.router({
  getActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CertificateArn: Schema.String,
          RoleArn: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DisassociateEnclaveCertificateIamRole'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisassociateEnclaveCertificateIamRole'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
