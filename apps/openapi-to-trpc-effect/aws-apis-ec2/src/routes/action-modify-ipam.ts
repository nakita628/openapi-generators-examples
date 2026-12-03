import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamRouter = t.router({
  getActionModifyIpam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          IpamId: Schema.String,
          Description: Schema.optionalKey(Schema.String),
          AddOperatingRegion: Schema.optionalKey(
            Schema.Array(AddIpamOperatingRegionSchema).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(50),
            ),
          ),
          RemoveOperatingRegion: Schema.optionalKey(
            Schema.Array(RemoveIpamOperatingRegionSchema).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(50),
            ),
          ),
          Action: Schema.Literal('ModifyIpam'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyIpam'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
