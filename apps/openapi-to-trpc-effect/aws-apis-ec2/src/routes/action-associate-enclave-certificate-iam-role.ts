import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAssociateEnclaveCertificateIamRoleRouter = t.router({
  getActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CertificateArn: Schema.String,
          RoleArn: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('AssociateEnclaveCertificateIamRole'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssociateEnclaveCertificateIamRole'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
