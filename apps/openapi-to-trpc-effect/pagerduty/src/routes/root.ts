import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postEntityTypeIdChangeTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_type: Schema.Literals(['users', 'teams', 'escalation_policies']),
          id: Schema.String,
          add: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literals(['tag', 'tag_reference']),
                label: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 191, {
                      expected: 'a string of at most 191 characters',
                    }),
                  ).annotate({
                    description: 'The label of the tag. Should be used when type is "tag".',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The id of the tag. Should be used when type is "tag_reference".',
                    readOnly: true,
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
            }),
          ),
          remove: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literal('tag_reference'),
                id: Schema.String.annotate({ description: 'The id of the tag', readOnly: true }),
              }),
            ).annotate({ description: 'Array of tag references to remove from the entity.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityTypeIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          entity_type: Schema.Literals(['users', 'teams', 'escalation_policies']),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ tags: Schema.Array(TagSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
