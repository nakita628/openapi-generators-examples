import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StackSchema } from '../components'

const t = initTRPC.create()

export const stacksRouter = t.router({
  getStacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          stackID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stacks: Schema.optionalKey(Schema.Array(StackSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksStackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksStackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String, orgID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStacksStackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stack_id: Schema.String,
          additionalResources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                kind: Schema.String,
                resourceID: Schema.String,
                templateMetaName: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          templateURLs: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksStackIdUninstall: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
