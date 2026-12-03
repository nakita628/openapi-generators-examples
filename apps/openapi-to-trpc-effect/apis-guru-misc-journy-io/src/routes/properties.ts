import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const propertiesRouter = t.router({
  getPropertiesAccounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
          }).annotate({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }).fields,
          ...Schema.Struct({
            data: Schema.Array(
              Schema.Struct({
                group: Schema.optionalKey(
                  Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                    description: 'Property group details',
                  }),
                ),
                isComputed: Schema.Boolean,
                label: Schema.String,
                name: Schema.String,
              }).annotate({ description: 'Properties details' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
          }).annotate({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }).fields,
          ...Schema.Struct({
            data: Schema.Array(
              Schema.Struct({
                group: Schema.optionalKey(
                  Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                    description: 'Property group details',
                  }),
                ),
                isComputed: Schema.Boolean,
                label: Schema.String,
                name: Schema.String,
              }).annotate({ description: 'Properties details' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
