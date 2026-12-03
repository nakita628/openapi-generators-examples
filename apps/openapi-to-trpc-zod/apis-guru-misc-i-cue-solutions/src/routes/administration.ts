import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getAdministrationEntity: t.procedure.output(z.array(EntityResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdministrationEntity: t.procedure.input(ToggleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationEntity: t.procedure
    .input(NewEntityRequestSchema)
    .output(z.uuid())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdministrationEntityId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationFileToJson: t.procedure.output(JsonForecastResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdministrationModel: t.procedure.output(z.array(MethodDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationModel: t.procedure
    .input(NewModelRequestSchema)
    .output(MethodDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrationModelEntityId: t.procedure
    .input(z.object({ entityId: z.int32() }))
    .output(z.array(MethodDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationModelEntityId: t.procedure
    .input(
      z.object({
        entityId: z.int32(),
        key: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(MethodDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationPlanningLevelLock: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdministrationPlanningLevelEntityIdId: t.procedure
    .input(z.object({ entityId: z.int32(), id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationToken: t.procedure
    .input(NewTokenRequestSchema)
    .output(z.uuid())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationUser: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationUser: t.procedure
    .input(NewUserRequestSchema)
    .output(z.uuid())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationUserLock: t.procedure.input(ToggleUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdministrationUserEntityId: t.procedure.input(z.object({ entityId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdministrationUserEntityIdId: t.procedure
    .input(z.object({ entityId: z.int32(), id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
