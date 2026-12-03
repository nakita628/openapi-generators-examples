import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  tags: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        slug: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id', 'name', 'slug'].includes(key)),
                      ),
                    ),
                  ),
                  parent_tag: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        slug: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id', 'name', 'slug'].includes(key)),
                      ),
                    ),
                  ),
                  one_per_topic: Schema.Boolean,
                  permissions: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'name', 'tags', 'parent_tag', 'one_per_topic', 'permissions'].includes(
                      key,
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['tag_groups'].includes(key)),
          ),
        ),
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
              tags: Schema.Array(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  slug: Schema.String,
                }),
              ),
              parent_tag: Schema.Array(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  slug: Schema.String,
                }),
              ),
              one_per_topic: Schema.Boolean,
              permissions: Schema.Struct({}),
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
