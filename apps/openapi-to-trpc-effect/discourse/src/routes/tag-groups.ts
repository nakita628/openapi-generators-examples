import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tagGroupsRouter = t.router({
  getTagGroupsIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_group: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.String),
              tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              one_per_topic: Schema.optionalKey(Schema.Boolean),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagGroupsIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.String),
          tag_group: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.String),
              tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              one_per_topic: Schema.optionalKey(Schema.Boolean),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
