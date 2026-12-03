import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const versionsRouter = t.router({
  postVersionsPublishAnon: t.procedure
    .input(v.partial(v.object({ specData: v.union([v.object({}), v.string()]), url: v.string() })))
    .output(v.object({ url: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionsVersionIdExportFormat: t.procedure
    .input(
      v.object({
        versionId: v.optional(v.string(), ''),
        format: v.optional(
          v.picklist([
            'oas.json',
            'oas.yaml',
            'raml08.yaml',
            'raml10.yaml',
            'stoplight.json',
            'stoplight.yaml',
          ]),
          'oas.json',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdImport: t.procedure
    .input(
      v.object({
        versionId: v.string(),
        options: v.optional(
          v.partial(
            v.object({
              removeExtraEndpoints: v.pipe(v.boolean(), v.description('Default: false.')),
              removeExtraSchemas: v.pipe(v.boolean(), v.description('Default: false.')),
              removeExtraTextSections: v.pipe(v.boolean(), v.description('Default: false.')),
              removeExtraTraits: v.pipe(v.boolean(), v.description('Default: false.')),
            }),
          ),
        ),
        specData: v.optional(v.union([v.object({}), v.string()])),
        url: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        data: v.object({
          endpointCount: v.number(),
          format: v.picklist(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX']),
          projectId: v.string(),
          schemaCount: v.number(),
          testCount: v.number(),
          textSectionCount: v.number(),
          traitCount: v.number(),
          versionId: v.string(),
          workspaceId: v.string(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionsVersionIdPublish: t.procedure
    .input(v.object({ versionId: v.string() }))
    .output(v.object({ customDomain: v.optional(v.string()), url: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdUnpublish: t.procedure
    .input(v.object({ versionId: v.string() }))
    .output(v.partial(v.object({ data: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
