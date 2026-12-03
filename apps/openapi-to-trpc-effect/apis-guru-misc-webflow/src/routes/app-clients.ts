import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppClientSchema, AppClientsSchema, EmptySchema, PostAppClientsSchema } from '../components'

const t = initTRPC.create()

export const appClientsRouter = t.router({
  getAppClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppClientsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppClients: t.procedure
    .input(Schema.toStandardSchemaV1(PostAppClientsSchema))
    .output(Schema.toStandardSchemaV1(AppClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClients: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppClientsAppClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appClientId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClientsAppClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ appClientId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppClientsAppClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appClientId: Schema.String,
          defaultLoginUrl: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          loginUrls: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
