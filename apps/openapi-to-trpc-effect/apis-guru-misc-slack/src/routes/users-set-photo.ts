import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersSetPhotoRouter = t.router({
  postUsersSetPhoto: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ok: DefsOkTrueSchema,
            profile: Schema.StructWithRest(
              Schema.Struct({
                avatar_hash: Schema.String.check(Schema.isPattern(/^[0-9a-f]{12}$/)),
                image_1024: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_192: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_24: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_32: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_48: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_512: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_72: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                image_original: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'avatar_hash',
                    'image_1024',
                    'image_192',
                    'image_24',
                    'image_32',
                    'image_48',
                    'image_512',
                    'image_72',
                    'image_original',
                  ].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from users.setPhoto method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
