import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../components'

const t = initTRPC.create()

export const StartupRouter = t.router({
  postStartupComplete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStartupConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(StartupConfigurationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStartupConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        StartupConfigurationDtoSchema.annotate({ description: 'The startup configuration DTO.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStartupFirstUser: t.procedure
    .output(Schema.toStandardSchemaV1(StartupUserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStartupRemoteAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        StartupRemoteAccessDtoSchema.annotate({ description: 'Startup remote access dto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStartupUser: t.procedure.output(Schema.toStandardSchemaV1(StartupUserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStartupUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        StartupUserDtoSchema.annotate({ description: 'The startup user DTO.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
