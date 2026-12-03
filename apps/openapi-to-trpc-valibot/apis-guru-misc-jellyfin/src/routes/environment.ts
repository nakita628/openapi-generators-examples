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
        path: v.pipe(v.string(), v.description('The path.')),
        includeFiles: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'An optional filter to include or exclude files from the results. true/false.',
          ),
        ),
        includeDirectories: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'An optional filter to include or exclude folders from the results. true/false.',
          ),
        ),
      }),
    )
    .output(v.array(FileSystemEntryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDrives: t.procedure.output(v.array(FileSystemEntryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentNetworkShares: t.procedure.output(v.array(FileSystemEntryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentParentPath: t.procedure
    .input(v.object({ path: v.pipe(v.string(), v.description('The path.')) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentValidatePath: t.procedure.input(ValidatePathDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
