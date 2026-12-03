import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EntityResponseSchema,
  JsonForecastResponseSchema,
  MethodDtoSchema,
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
} from '../components'

const t = initTRPC.create()

export const administrationRouter = t.router({
  getAdministrationEntity: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EntityResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationEntity: t.procedure
    .input(Schema.toStandardSchemaV1(ToggleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationEntity: t.procedure
    .input(Schema.toStandardSchemaV1(NewEntityRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdministrationEntityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationFileToJson: t.procedure
    .output(Schema.toStandardSchemaV1(JsonForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrationModel: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MethodDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationModel: t.procedure
    .input(Schema.toStandardSchemaV1(NewModelRequestSchema))
    .output(Schema.toStandardSchemaV1(MethodDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrationModelEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MethodDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationModelEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityId: Schema.Number.check(Schema.isInt32()),
          key: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MethodDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationPlanningLevelLock: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdministrationPlanningLevelEntityIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityId: Schema.Number.check(Schema.isInt32()),
          id: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationToken: t.procedure
    .input(Schema.toStandardSchemaV1(NewTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationUser: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationUser: t.procedure
    .input(Schema.toStandardSchemaV1(NewUserRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationUserLock: t.procedure
    .input(Schema.toStandardSchemaV1(ToggleUserRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrationUserEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdministrationUserEntityIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityId: Schema.Number.check(Schema.isInt32()),
          id: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
