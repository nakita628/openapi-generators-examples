import { initTRPC, TRPCError } from '@trpc/server'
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
  getStartupConfiguration: t.procedure.output(StartupConfigurationDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStartupConfiguration: t.procedure
    .input(StartupConfigurationDtoSchema.meta({ description: 'The startup configuration DTO.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStartupFirstUser: t.procedure.output(StartupUserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStartupRemoteAccess: t.procedure
    .input(StartupRemoteAccessDtoSchema.meta({ description: 'Startup remote access dto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStartupUser: t.procedure.output(StartupUserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStartupUser: t.procedure
    .input(StartupUserDtoSchema.meta({ description: 'The startup user DTO.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
