import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphTeamsTemplateCollectionResponseSchema,
  MicrosoftGraphTeamsTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const teamsTemplatesRouter = t.router({
  getTeamsTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTemplateCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTemplateSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTemplatesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTemplatesTeamsTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsTemplate-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTemplatesTeamsTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'teamsTemplate-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTemplatesTeamsTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsTemplate-id': Schema.String,
          body: MicrosoftGraphTeamsTemplateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
