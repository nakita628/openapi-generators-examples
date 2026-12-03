import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DefaultDirectoryBrowserInfoDtoSchema,
  FileSystemEntryInfoSchema,
  ValidatePathDtoSchema,
} from '../components'

export const getEnvironmentDefaultDirectoryBrowser = os
  .route({
    method: 'GET',
    path: '/Environment/DefaultDirectoryBrowser',
    tags: ['Environment'],
    summary: 'Get Default directory browser.',
    successDescription: 'Default directory browser returned.',
  })
  .output(DefaultDirectoryBrowserInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentDirectoryContents = os
  .route({
    method: 'GET',
    path: '/Environment/DirectoryContents',
    tags: ['Environment'],
    summary: 'Gets the contents of a given directory in the file system.',
    successDescription: 'Directory contents returned.',
  })
  .input(
    v.object({
      path: v.string(),
      includeFiles: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeDirectories: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(FileSystemEntryInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentDrives = os
  .route({
    method: 'GET',
    path: '/Environment/Drives',
    tags: ['Environment'],
    summary: "Gets available drives from the server's file system.",
    successDescription: 'List of entries returned.',
  })
  .output(v.array(FileSystemEntryInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentParentPath = os
  .route({
    method: 'GET',
    path: '/Environment/ParentPath',
    tags: ['Environment'],
    summary: 'Gets the parent path of a given path.',
  })
  .input(v.object({ path: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvironmentValidatePath = os
  .route({
    method: 'POST',
    path: '/Environment/ValidatePath',
    tags: ['Environment'],
    summary: 'Validates path.',
    successStatus: 204,
    successDescription: 'Path validated.',
  })
  .input(v.pipe(ValidatePathDtoSchema, v.description('Validate path object.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
