import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IntegrationRequestSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  postIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ),
          notes: Schema.optionalKey(Schema.String),
          user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
