import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyInstanceMetadataOptionsRouter = t.router({
  getActionModifyInstanceMetadataOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String,
          HttpTokens: Schema.optionalKey(Schema.Literals(['optional', 'required'])),
          HttpPutResponseHopLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          HttpEndpoint: Schema.optionalKey(Schema.Literals(['disabled', 'enabled'])),
          DryRun: Schema.optionalKey(Schema.Boolean),
          HttpProtocolIpv6: Schema.optionalKey(Schema.Literals(['disabled', 'enabled'])),
          InstanceMetadataTags: Schema.optionalKey(Schema.Literals(['disabled', 'enabled'])),
          Action: Schema.Literal('ModifyInstanceMetadataOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMetadataOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyInstanceMetadataOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
