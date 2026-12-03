import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DefaultDirectoryBrowserInfoDtoSchema,
  FileSystemEntryInfoSchema,
  ValidatePathDtoSchema,
} from '../components'

const t = initTRPC.create()

export const EnvironmentRouter = t.router({
  getEnvironmentDefaultDirectoryBrowser: t.procedure
    .output(DefaultDirectoryBrowserInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDirectoryContents: t.procedure
    .input(
      v.object({
        path: v.string(),
        includeFiles: v.optional(v.boolean(), false),
        includeDirectories: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(FileSystemEntryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDrives: t.procedure.output(v.array(FileSystemEntryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentParentPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentValidatePath: t.procedure
    .input(v.pipe(ValidatePathDtoSchema, v.description('Validate path object.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
