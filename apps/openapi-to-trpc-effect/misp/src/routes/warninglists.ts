import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

const t = initTRPC.create()

export const warninglistsRouter = t.router({
  getWarninglists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Warninglists: Schema.optionalKey(
            Schema.Array(Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Warninglists: Schema.optionalKey(
            Schema.Array(Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) })),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsToggleEnable: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1 warninglist(s) disabled'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWarninglistsViewWarninglistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warninglistId: WarninglistIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Warninglist: Schema.optionalKey(WarninglistSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsCheckValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10.128.0.2'] })),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Successfully updated 1 warninglists.'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Successfully updated 1 warninglists.'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/warninglists/update'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
