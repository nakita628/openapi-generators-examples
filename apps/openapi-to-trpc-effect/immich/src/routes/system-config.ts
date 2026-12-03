import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminConfigDtoSchema, SystemConfigTemplateStorageOptionDtoSchema } from '../components'

const t = initTRPC.create()

export const systemConfigRouter = t.router({
  getSystemConfig: t.procedure.output(Schema.toStandardSchemaV1(AdminConfigDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemConfig: t.procedure
    .input(Schema.toStandardSchemaV1(AdminConfigDtoSchema))
    .output(Schema.toStandardSchemaV1(AdminConfigDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigDefaults: t.procedure
    .output(Schema.toStandardSchemaV1(AdminConfigDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigStorageTemplateOptions: t.procedure
    .output(Schema.toStandardSchemaV1(SystemConfigTemplateStorageOptionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
