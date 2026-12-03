import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PortainerResourceControlSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const resourceControlsRouter = t.router({
  postResourceControls: t.procedure
    .input(Schema.toStandardSchemaV1(ResourcecontrolsResourceControlCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerResourceControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourceControlsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          AdministratorsOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Permit access to resource only to admins',
              jsonSchemaExamples: [true],
            }),
          ),
          Public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Permit access to the associated resource to any user',
              jsonSchemaExamples: [true],
            }),
          ),
          Teams: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of team identifiers with access to the associated resource',
              jsonSchemaExamples: [[7]],
            }),
          ),
          Users: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of user identifiers with access to the associated resource',
              jsonSchemaExamples: [[4]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerResourceControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourceControlsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
