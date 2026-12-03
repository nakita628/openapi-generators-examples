import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.pipe(StartupConfigurationDtoSchema, v.description('The startup configuration DTO.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStartupFirstUser: t.procedure.output(StartupUserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStartupRemoteAccess: t.procedure
    .input(v.pipe(StartupRemoteAccessDtoSchema, v.description('Startup remote access dto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStartupUser: t.procedure.output(StartupUserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStartupUser: t.procedure
    .input(v.pipe(StartupUserDtoSchema, v.description('The startup user DTO.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
