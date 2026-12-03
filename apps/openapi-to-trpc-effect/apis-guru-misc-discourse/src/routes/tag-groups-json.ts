import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_groups: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.String),
                one_per_topic: Schema.optionalKey(Schema.Boolean),
                parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                permissions: Schema.optionalKey(
                  Schema.Struct({ staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
                ),
                tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagGroupsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            tag_group: Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              one_per_topic: Schema.Boolean,
              parent_tag_name: Schema.Array(Schema.Unknown),
              permissions: Schema.Struct({}),
              tag_names: Schema.Array(Schema.Unknown),
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['tag_group'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
