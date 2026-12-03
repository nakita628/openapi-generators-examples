import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        path: z.string().meta({ description: 'The path.' }),
        includeFiles: z
          .boolean()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude files from the results. true/false.',
          })
          .exactOptional(),
        includeDirectories: z
          .boolean()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude folders from the results. true/false.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(FileSystemEntryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDrives: t.procedure.output(z.array(FileSystemEntryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentNetworkShares: t.procedure.output(z.array(FileSystemEntryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentParentPath: t.procedure
    .input(z.object({ path: z.string().meta({ description: 'The path.' }) }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentValidatePath: t.procedure.input(ValidatePathDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
