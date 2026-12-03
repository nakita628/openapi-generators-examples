import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  PreviewFileResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(v.object({ resource: v.string(), include: v.optional(v.string()) }))
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the folder to create. Required if **path** is not used'),
          ),
          parentResource: v.pipe(
            v.string(),
            v.description(
              'Resource identifier where to create a folder. Required if **path** is not used',
            ),
          ),
          path: v.pipe(
            v.string(),
            v.description("Fully-qualified path to the new folder including folder's name"),
          ),
        }),
      ),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResources: t.procedure
    .input(
      v.object({
        resources: v.pipe(
          v.array(v.string()),
          v.description('Resource identifiers of items to delete.'),
        ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCompress: t.procedure
    .input(
      v.object({
        archiveName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the zip archive to create. If left blank, current date will be used.',
            ),
          ),
        ),
        parentResource: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource identifier of the folder where zip archive should be created.'),
          ),
        ),
        resources: v.pipe(
          v.array(v.string()),
          v.description('Resource identifiers for file(s)/folder(s) to include in new zip file'),
        ),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCopy: t.procedure
    .input(
      v.object({
        parentResource: v.pipe(
          v.string(),
          v.description('Resource identifier for folder where items will be copied to.'),
        ),
        resources: v.pipe(
          v.array(v.string()),
          v.description('Resource identifier(s) of items to be copied to a new location'),
        ),
      }),
    )
    .output(ResourceCopyMoveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDownload: t.procedure
    .input(
      v.object({ 'resources[]': v.array(v.string()), downloadArchiveName: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesExtract: t.procedure
    .input(
      v.object({
        parentResource: v.pipe(
          v.string(),
          v.description('Resource identifier for folder files should be extracted to.'),
        ),
        resource: v.pipe(
          v.string(),
          v.description('Resource identifier of zip archive to be extracted.'),
        ),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesList: t.procedure
    .input(
      v.object({
        resource: v.string(),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['name'] }))),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        type: v.optional(v.string()),
        name: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesListId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['name'] }))),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        type: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesMove: t.procedure
    .input(
      v.object({
        parentResource: v.pipe(
          v.string(),
          v.description('Resource identifier of folder to move files/folders to.'),
          v.metadata({ examples: ['/copyhere'] }),
        ),
        resources: v.pipe(
          v.array(v.string()),
          v.description('Array containing file/folder paths to move.'),
          v.metadata({ examples: [['/testone.jpg', '/folder']] }),
        ),
      }),
    )
    .output(ResourceCopyMoveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesPreview: t.procedure
    .input(
      v.object({
        resource: v.string(),
        size: v.picklist(['small', 'medium', 'large']),
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(PreviewFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesUpload: t.procedure
    .input(
      v.object({
        path: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        resume: v.optional(v.boolean(), true),
        allowOverwrite: v.optional(v.boolean(), false),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The new name for the resource (file or folder).'),
            v.metadata({ examples: ['my-renamed-file.txt'] }),
          ),
        ),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
