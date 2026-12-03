import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  TelegrafPluginRequestSchema,
  TelegrafSchema,
  TelegrafsSchema,
} from '../components'

const t = initTRPC.create()

export const telegrafsRouter = t.router({
  getTelegrafs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TelegrafsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafs: t.procedure
    .input(Schema.toStandardSchemaV1(TelegrafPluginRequestSchema))
    .output(Schema.toStandardSchemaV1(TelegrafSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TelegrafSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTelegrafsTelegrafID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telegrafID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          plugins: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                alias: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                config: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({ buckets: Schema.optionalKey(Schema.Array(Schema.String)) }),
          ),
          config: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TelegrafSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telegrafID: Schema.String,
          labelID: Schema.String.annotate({
            description: 'A label ID.\nSpecifies the label to attach.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ telegrafID: Schema.String, labelID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telegrafID: Schema.String,
          id: Schema.String.annotate({
            description: 'The ID of the user to add to the resource.\n',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user to add to the resource.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, telegrafID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDOwners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telegrafID: Schema.String,
          id: Schema.String.annotate({
            description: 'The ID of the user to add to the resource.\n',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user to add to the resource.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceOwnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDOwnersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, telegrafID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
