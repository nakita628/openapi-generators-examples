import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const developersRouter = t.router({
  getDevelopers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevelopersDeveloperId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevelopersDeveloperId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          type: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevelopersDeveloperId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevelopersDeveloperId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          type: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
